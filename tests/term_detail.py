"""Verify the published term detail page in a fresh Playwright context."""
import argparse

from playwright.sync_api import Page, expect, sync_playwright


def check_detail(page: Page) -> None:
    page.goto("/terms/bottom-sheet", wait_until="networkidle")
    trigger = page.get_by_role("button", name="추천순 · 정렬")
    sheet = page.get_by_role("dialog", name="정렬 기준")
    items = page.get_by_role("list", name="상품 목록").get_by_role("listitem")
    first = page.get_by_role("radio", name="추천순")
    latest = page.get_by_role("radio", name="최신순")
    expect(items.first).to_contain_text("캔버스 백")
    trigger.focus()
    trigger.press("Enter")
    expect(first).to_be_focused()
    first.press("ArrowDown")
    expect(latest).to_be_checked()
    expect(page.locator("ol li").first).to_contain_text("캔버스 백")
    page.keyboard.press("Escape")
    expect(sheet).not_to_be_visible()
    expect(trigger).to_be_focused()
    trigger.click()
    expect(first).to_be_checked()
    latest.check()
    sheet.get_by_role("button", name="적용").click()
    trigger = page.get_by_role("button", name="최신순 · 정렬")
    expect(trigger).to_be_focused()
    expect(items.first).to_contain_text("스틸 텀블러")
    trigger.click()
    expect(latest).to_be_checked()
    first.check()
    sheet.get_by_role("button", name="닫기").click()
    expect(trigger).to_be_focused()
    expect(items.first).to_contain_text("스틸 텀블러")
    for width in (320, 360, 768, 1440):
        page.set_viewport_size({"width": width, "height": 800})
        trigger.click()
        expect(latest).to_be_checked()
        assert sheet.evaluate("el => el.scrollWidth <= el.clientWidth")
        page.keyboard.press("Escape")
        expect(trigger).to_be_focused()
        assert page.evaluate("document.documentElement.scrollWidth") == width


def check_practices(page: Page) -> None:
    def open_demo(slug):
        page.goto("/terms/" + slug, wait_until="networkidle")
        region = page.get_by_role("region", name="직접 해보기", exact=True)
        expect(region).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
        return region

    page.set_viewport_size({"width": 320, "height": 720})
    for slug, label in [("modal", "파일 삭제"), ("drawer", "메뉴 열기")]:
        demo = open_demo(slug)
        trigger = demo.get_by_role("button", name=label)
        trigger.focus()
        trigger.press("Enter")
        dialog = demo.get_by_role("dialog")
        expect(dialog).to_be_visible()
        assert dialog.evaluate("d => d.contains(document.activeElement) && d.scrollWidth <= d.clientWidth")
        page.keyboard.press("Escape")
        expect(trigger).to_be_focused()
        trigger.click()
        dialog.get_by_role("button", name="삭제" if slug == "modal" else "보낸 편지함", exact=True).click()
        expect(dialog).not_to_be_visible()
        expect(demo.get_by_role("status")).to_contain_text("삭제했어요" if slug == "modal" else "보낸 편지함")
        if slug == "modal":
            demo.get_by_role("button", name="파일 복원").click()
            expect(trigger).to_be_visible()

    demo = open_demo("accordion")
    question = demo.locator("summary").first
    question.press("Enter")
    expect(demo.locator("details p").first).to_be_visible()
    question.press("Space")
    expect(demo.locator("details p").first).not_to_be_visible()

    demo = open_demo("tabs")
    tabs = demo.get_by_role("tab")
    tabs.first.press("ArrowRight")
    expect(tabs.last).to_be_focused()
    expect(tabs.last).to_have_attribute("aria-selected", "true")
    expect(demo.get_by_role("tabpanel")).to_contain_text("한 손")
    tabs.last.press("Home")
    expect(tabs.first).to_be_focused()

    demo = open_demo("toast")
    demo.get_by_role("button", name="예시 저장").click()
    expect(demo.get_by_role("status")).to_contain_text("저장했어요")
    demo.get_by_role("textbox").fill("수정 중")
    expect(demo.get_by_role("status")).to_be_empty(timeout=4500)
    expect(demo.get_by_role("textbox")).to_be_focused()

    demo = open_demo("snackbar")
    demo.get_by_role("button", name="파일 삭제").click()
    demo.get_by_role("button", name="실행 취소").click()
    expect(demo.get_by_text("기획안.pdf")).to_be_visible()
    expect(demo.get_by_role("button", name="파일 삭제")).to_be_focused()

    for slug, role in [("checkbox", "checkbox"), ("radio-button", "radio")]:
        choices = open_demo(slug).get_by_role(role)
        choices.last.check()
        expect(choices.last).to_be_checked()
        assert choices.first.is_checked() == (role == "checkbox")
    country = open_demo("select").get_by_role("combobox", name="배송 국가")
    country.select_option(label="일본")
    expect(country).to_have_value("일본")


def check_clipboard(page: Page) -> None:
    # Run only in an isolated Chromium test profile.
    page.context.grant_permissions(["clipboard-write", "clipboard-read"])
    copy = page.get_by_role("button", name="요청문 복사")
    prompt = page.locator("p.whitespace-pre-wrap:visible")
    copy.click()
    expect(page.get_by_role("button", name="복사 완료")).to_be_visible()
    pasted = page.evaluate("navigator.clipboard.readText()")
    # Windows may encode one logical line break as CRLF.
    assert pasted.replace("\r\n", "\n") == prompt.inner_text().replace("\r\n", "\n")
    expect(copy).to_be_visible(timeout=4000)
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: undefined, configurable: true})")
    copy.click()
    expect(page.get_by_text("복사할 수 없어요.", exact=False)).to_be_visible()
    expect(prompt).to_be_visible()
    page.evaluate("delete navigator.clipboard")
    page.get_by_role("button", name="다시 시도").click()
    expect(page.get_by_role("button", name="복사 완료")).to_be_visible()
    page.get_by_role("link", name="드로어", exact=True).click()
    expect(page.get_by_role("heading", name="드로어 Drawer", level=1)).to_be_visible()
    expect(copy).to_be_visible()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=3000)
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        try:
            page = browser.new_page(base_url=f"http://127.0.0.1:{args.port}", locale="ko-KR")
            check_detail(page)
            check_clipboard(page)
            check_practices(page)
            print("Detail and browser clipboard checks passed.")
        finally:
            browser.close()
