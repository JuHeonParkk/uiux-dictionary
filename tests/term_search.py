"""Run against a UIlingo development or production server with --port."""

import argparse
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import Page, expect, sync_playwright


def check_card_order(card) -> None:
    assert card.evaluate("""el => {
        const title = el.querySelector("h3").getBoundingClientRect();
        const text = el.querySelector(":scope > p").getBoundingClientRect();
        const preview = el.querySelector("figure svg").getBoundingClientRect();
        return title.bottom <= text.top && text.bottom <= preview.top &&
            Math.abs(el.getBoundingClientRect().bottom - preview.bottom - 17) < 1;
    }""")


def check_suggestions(page: Page) -> None:
    page.goto("/", wait_until="networkidle")
    field = page.get_by_role("combobox", name="용어 검색")
    expect(field).to_have_attribute("aria-keyshortcuts", "/ Control+k Meta+k")
    page.keyboard.press("/")
    expect(field).to_be_focused()
    field.fill("ㅂㅌㅅㅌ")
    field.press("ArrowDown")
    expect(page.get_by_role("option", selected=True).first).to_contain_text("바텀 시트")
    field.press("Escape")
    expect(field).to_have_value("ㅂㅌㅅㅌ")
    expect(field).to_have_attribute("aria-expanded", "false")
    field.press("ArrowUp")
    field.press("Enter")
    expect(page.get_by_role("region", name="검색 결과 1개")).to_be_visible()
    expect(page.locator("main mark").first).to_have_text("바텀 시트")
    expect(field).to_have_attribute("aria-keyshortcuts", "/ Control+k Meta+k")
    page.keyboard.press("Control+k")
    expect(field).to_be_focused()
    field.fill("바텀시뜨")
    field.press("Enter")
    expect(page.get_by_role("heading", name="검색 결과 0개")).to_be_visible()
    page.get_by_role("region", name="비슷한 검색어").get_by_role("button", name="바텀 시트").click()
    expect(field).to_have_value("바텀 시트")
    page.goto("/", wait_until="networkidle")
    expect(field).to_have_attribute("aria-keyshortcuts", "/ Control+k Meta+k")
    field.focus()
    expect(page.get_by_role("option", name="바텀 시트")).to_be_visible()
    page.get_by_role("button", name="바텀시뜨 삭제", exact=True).click()
    expect(page.get_by_role("option", name="바텀시뜨")).to_have_count(0)
    expect(page.get_by_role("option", name="바텀 시트")).to_be_visible()
    expect(field).to_be_focused()
    page.get_by_role("button", name="전체 삭제").click()
    expect(page.get_by_role("listbox")).to_have_count(0)
    page.reload(wait_until="networkidle")
    expect(field).to_have_attribute("aria-keyshortcuts", "/ Control+k Meta+k")
    field.focus()
    expect(page.get_by_role("listbox")).to_have_count(0)
    field.fill("바텀")
    page.get_by_role("option", name="바텀 시트", exact=False).first.click()
    expect(field).to_have_value("바텀 시트")
    expect(page.get_by_role("region", name="검색 결과 1개")).to_be_visible()


def check_search(page: Page) -> None:
    page.goto("/", wait_until="networkidle")
    field = page.get_by_role("combobox", name="용어 검색")
    count = page.get_by_role("status").filter(has_text="개")
    results = page.get_by_role("region", name="검색 결과 1개")
    phrase = "아래에서 올라오는 패널"
    examples = page.get_by_role("list", name="검색 예문")
    expect(examples.get_by_role("link")).to_have_count(3)
    field.fill(phrase)
    field.dispatch_event("compositionstart")
    field.press("Enter")
    expect(examples).to_be_visible()
    field.dispatch_event("compositionend")
    field.press("Enter")
    expect(count).to_have_text("검색 결과 1개")
    expect(results.get_by_role("link")).to_have_count(1)
    expect(results.get_by_role("link")).to_have_attribute("href", "/terms/bottom-sheet?" + urlsplit(page.url).query)
    related = page.get_by_role("region", name="함께 살펴볼 용어")
    expect(related.get_by_role("link")).to_contain_text(["드로어", "모달"])

    history_size = page.evaluate("history.length")
    original_url = page.url
    field.dispatch_event("compositionstart")
    field.fill("상단 경로")
    field.press("Enter")
    expect(field).to_have_value("상단 경로")
    assert page.url == original_url
    field.dispatch_event("compositionend")
    expect(results.get_by_role("link").first).to_contain_text("브레드크럼")
    field.fill("바텀 시트")
    field.press("Escape")
    page.locator("fieldset").get_by_text("입력", exact=True).click()
    expect(count).to_have_text("검색 결과 0개")
    page.get_by_role("button", name="모든 분류에서 1개 보기").click()
    expect(field).to_have_value("바텀 시트")
    expect(count).to_have_text("검색 결과 1개")
    page.locator("fieldset").get_by_text("오버레이", exact=True).click()
    page.get_by_role("button", name="검색어 지우기").click()
    expect(field).to_be_focused()
    field.press("Escape")
    overlay = page.get_by_role("radio", name="오버레이")
    expect(overlay).to_be_checked()
    expect(count).to_have_text("검색 결과 9개")
    assert urlsplit(page.url).query == "category=overlay"
    page.get_by_role("button", name="초기화").click()
    expect(count).to_have_text("요소 둘러보기 100개")
    expect(field).to_have_value("")
    assert page.url.endswith("/terms")

    field.fill("빙글빙글 도는 버튼")
    page.locator("fieldset").get_by_text("입력", exact=True).click()
    expect(page.get_by_role("heading", name="일치하는 용어가 없어요")).to_be_visible()
    page.get_by_role("button", name=f"“{phrase}” 검색").click()
    expect(field).to_have_value(phrase)
    expect(page.get_by_role("radio", name="전체", exact=True)).to_be_checked()
    assert parse_qs(urlsplit(page.url).query) == {"q": [phrase]}
    field.fill("")
    field.press_sequentially("bottom sheet")
    field.press("Escape")
    expect(results.get_by_role("link")).to_contain_text("Bottom Sheet")
    page.locator("fieldset").get_by_text("오버레이", exact=True).click()
    expect(overlay).to_be_checked()
    assert page.url.endswith("/terms?q=bottom+sheet&category=overlay")
    assert page.evaluate("history.length") == history_size
    url = page.url
    page.reload(wait_until="networkidle")

    def restored() -> None:
        expect(field).to_have_value("bottom sheet")
        expect(overlay).to_be_checked()
        expect(count).to_have_text("검색 결과 1개")
        expect(related.get_by_role("link")).to_contain_text(["드로어", "모달"])
        assert page.url == url

    restored()
    for width in [320, 360, 768, 1024, 1440]:
        page.set_viewport_size({"width": width, "height": 800})
        page.evaluate("document.documentElement.style.fontSize = '200%'")
        assert page.evaluate("document.documentElement.scrollWidth") == width, width
        assert field.bounding_box()["width"] >= 120, width
        page.evaluate("document.documentElement.style.removeProperty('font-size')")
    page.evaluate("""Object.defineProperty(navigator, 'clipboard', {
      value: {writeText: async text => { window.copied = text; }}
    })""")
    term = results.get_by_role("link", name="바텀 시트 Bottom Sheet")
    check_card_order(term)
    term.focus()
    term.press("Enter")
    expect(page).to_have_title("바텀 시트 (Bottom Sheet) | UIlingo")
    page.get_by_role("button", name="요청문 복사").click()
    expect(page.get_by_role("button", name="복사 완료")).to_be_visible()
    assert page.evaluate("window.copied") == page.locator("p.whitespace-pre-wrap:visible").inner_text()
    page.go_back()
    restored()
    term.locator("figure").click()
    page.get_by_role("link", name="검색 결과").click()
    restored()
    response = page.goto("/terms/missing-term?q=bottom+sheet&category=overlay", wait_until="networkidle")
    assert response.status == 404
    expect(page.get_by_role("heading", name="페이지를 찾을 수 없어요")).to_be_visible()
    page.get_by_role("link", name="검색 결과").click()
    restored()
    page.goto("/terms?category=unknown", wait_until="networkidle")
    expect(count).to_have_text("요소 둘러보기 100개")
    expect(page.get_by_role("radio", name="전체", exact=True)).to_be_checked()


def check_position(page: Page) -> None:
    page.goto("/terms", wait_until="networkidle")
    page.get_by_role("button", name="나머지").evaluate("el => el.click()")
    card = page.locator("main a[data-term]").nth(26)
    card.evaluate("el => el.scrollIntoView({block: 'center'})")
    before = card.bounding_box()["y"]
    card.click()
    expect(page.locator("h1")).to_be_visible()
    page.wait_for_url("**/terms/*")
    page.go_back()
    expect(card).to_be_focused()
    assert abs(before - card.bounding_box()["y"]) < 5
    page.get_by_role("button", name="맨 위로").click()
    expect(page.get_by_role("combobox", name="용어 검색")).to_be_focused()
    assert page.evaluate("window.scrollY") == 0


def check_gallery(page: Page) -> None:
    previews = page.locator("main figure > svg")
    expect(previews.first).to_be_visible()
    assert 0 < previews.count() < 100
    expect(page.locator("figure :is(a,button,input,[tabindex])")).to_have_count(0)
    for width, columns in [(320, 1), (360, 1), (768, 2), (1024, 2), (1440, 2)]:
        page.set_viewport_size({"width": width, "height": 800})
        grid = page.locator("main section ul").first
        assert grid.evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length") == columns
        check_card_order(grid.get_by_role("link").first)
        left = max(16, (width - 824) / 2)
        for selector in ("main h1", "form", "fieldset", "#results", "main section li:first-child"):
            assert page.locator(selector).first.bounding_box()["x"] == left, (selector, width)
        coords = page.locator("fieldset label").evaluate_all(
            "nodes => nodes.map(e => [e.offsetLeft, e.offsetTop, e.offsetWidth])")
        page.get_by_role("radio", name="입력", exact=True).focus()
        page.keyboard.press("Space")
        expect(page.get_by_role("radio", name="입력", exact=True)).to_be_checked()
        assert coords == page.locator("fieldset label").evaluate_all(
            "nodes => nodes.map(e => [e.offsetLeft, e.offsetTop, e.offsetWidth])")
        page.get_by_role("button", name="초기화").click()
        page.keyboard.press("Escape")  # Dismiss recent searches before checking the cards.
        expect(page.get_by_role("radio", name="전체", exact=True)).to_be_checked()
        for scale in ["100%", "200%"]:
            page.evaluate("s => document.documentElement.style.fontSize = s", scale)
            assert page.evaluate("document.documentElement.scrollWidth") == width, (width, scale)
        page.evaluate("document.documentElement.style.removeProperty('font-size')")

    assert previews.first.bounding_box()["y"] == previews.nth(1).bounding_box()["y"]
    assert previews.nth(2).bounding_box()["y"] > previews.first.bounding_box()["y"]
    card = page.get_by_role("link", name="바텀 시트 Bottom Sheet", exact=True)
    expect(card.locator("figure")).to_have_count(1)
    card.locator("h3").hover()
    expect(card).to_have_css("text-decoration-line", "none")
    expect(card.locator("h3")).to_have_css("text-decoration-line", "none")
    for part in [previews.first, card.locator(":scope > p"), card]:
        part.click(position={"x": 8, "y": 8})
        expect(page.get_by_role("heading", level=1)).to_contain_text("바텀 시트")
        page.go_back()
        expect(card).to_be_visible()
    for index in range(100):
        preview = previews.nth(index)
        preview.scroll_into_view_if_needed()
        expect(preview).to_have_attribute("data-active", "")
        page.wait_for_function("svg => svg.getAnimations({subtree:true}).length > 0", arg=preview.element_handle(), timeout=3000)
        assert preview.evaluate("""svg => {
            const animations = svg.getAnimations({subtree:true});
            return animations.length > 0 && animations.every(a =>
                a.playState === 'running' && a.effect.getTiming().iterations === Infinity &&
                Math.round(a.effect.getTiming().duration) === (svg.hasAttribute("data-notice") ? 4220 :
                    svg.dataset.tempo === "quick" ? 3670 : svg.dataset.tempo === "slow" ? 4070 :
                    svg.closest("li").querySelector("a").pathname === "/terms/loading-spinner" ? 1000 : 3870));
        }"""), (index, preview.locator("xpath=ancestor::a").get_attribute("href"))
    expect(previews).to_have_count(100)
    expect(previews.first).not_to_have_attribute("data-active", "")
    expect(previews.first.locator(":scope > *")).to_have_count(0)
    assert page.locator("main figure > svg:has(> *)").count() < previews.count() // 2
    previews.first.scroll_into_view_if_needed()
    expect(previews.first.locator("rect").first).to_be_visible()
    previews.last.scroll_into_view_if_needed()
    page.emulate_media(reduced_motion="reduce")
    expect(page.locator("figcaption")).to_have_count(100)
    page.wait_for_function("!document.querySelector('main').getAnimations({subtree:true}).length")
    page.emulate_media(reduced_motion="no-preference")
    page.wait_for_function("""document.querySelector('li:last-child figure svg')
        .getAnimations({subtree:true}).length > 0""")

    page.set_viewport_size({"width": 360, "height": 800})
    page.goto("/", wait_until="networkidle")
    examples = page.get_by_role("list", name="검색 예문")
    expect(examples.get_by_role("link")).to_have_count(2)
    examples.get_by_role("link", name="잠깐 뜨는 알림").click()
    expect(page.get_by_role("link", name="토스트 Toast")).to_be_visible()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", default=3000, type=int)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        try:
            page = browser.new_page(base_url=f"http://127.0.0.1:{args.port}", locale="ko-KR")
            page.set_default_timeout(30000)
            expect.set_options(timeout=15000)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            check_search(page)
            check_gallery(page)
            check_suggestions(page)
            check_position(page)
            assert not errors, errors
            print("Term search checks passed.")
        finally:
            browser.close()
