"""Smoke tests for UIlingo's development-only design system. Start Next.js first."""

import argparse
import re

from playwright.sync_api import Page, expect, sync_playwright


SIZES = [(320, 640), (360, 800), (768, 1024), (799, 800), (800, 800), (1024, 768), (1440, 900)]


def check_layout(page: Page, path: str) -> None:
    page.goto(path, wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    for width, height in SIZES:
        page.set_viewport_size({"width": width, "height": height})
        header = page.locator("header")
        expect(header).to_have_css("height", "64px" if width < 768 else "80px")
        left = max(16, (width - 824) / 2)
        for selector in ['header a[href="/"]', "main h1"]:
            assert page.locator(selector).bounding_box()["x"] == left, (width, selector)
        right = width - left
        nav = page.locator("header nav").bounding_box()
        assert nav["x"] + nav["width"] == right, (path, width)
        if path == "/design-system":
            for selector in ["form", "fieldset", "footer .type-wordmark"]:
                assert page.locator(selector).bounding_box()["x"] == left, (width, selector)
        else:
            form = page.locator("form").bounding_box()
            demo = page.get_by_role("img", name="바텀 시트 예시", exact=False)
            assert form["x"] == left
            assert demo.is_visible() == (width >= 800)
            if demo.is_visible():
                box = demo.bounding_box()
                assert box["x"] + box["width"] == right
                assert box["x"] - (form["x"] + form["width"]) == 24
        for scale in ("100%", "200%"):
            page.evaluate("value => document.documentElement.style.fontSize = value", scale)
            assert page.evaluate("document.documentElement.scrollWidth") == width, (path, width, scale)
        page.evaluate("document.documentElement.style.removeProperty('font-size')")


def check_controls(page: Page) -> None:
    page.keyboard.press("Tab")
    expect(page.get_by_role("link", name="본문으로 건너뛰기")).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.locator("main")).to_be_focused()

    search = page.get_by_role("searchbox", name="용어 검색")
    search.fill("  아래에서 올라오는 패널  ")
    search.dispatch_event("compositionstart")
    search.press("Enter")
    expect(page.get_by_text("제출한 검색어 · 없음")).to_be_visible()
    search.dispatch_event("compositionend")
    search.press("Enter")
    expect(page.get_by_text("제출한 검색어 · 아래에서 올라오는 패널")).to_be_visible()

    first = page.get_by_role("radio", name="전체")
    first.focus()
    page.keyboard.press("ArrowRight")
    page.get_by_role("button", name="검색어 지우기").click()
    expect(search).to_be_focused()
    expect(search).to_have_value("")
    expect(page.get_by_role("radio", name="레이아웃")).to_be_checked()

    page.get_by_role("checkbox", name="검색 오류 상태 보기").check()
    expect(search).to_have_attribute("aria-invalid", "true")
    expect(search).to_have_accessible_description("검색 결과를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.")
    search.focus()
    field = page.locator("form > div")
    expect(field).to_have_css("outline-width", "2px")
    expect(field).to_have_css("box-shadow", re.compile(r"rgb\(171, 41, 68\).*2px inset"))
    page.get_by_role("button", name="초기화").click()
    expect(first).to_be_checked()
    expect(search).to_have_attribute("aria-invalid", "false")
    expect(page.get_by_role("button", name="비활성")).to_be_disabled()


def check_loading(page: Page) -> None:
    section = page.locator("#loading")
    open_loader = section.get_by_role("button", name="전체 화면 로딩 보기")
    loader = section.get_by_role("status").filter(has_text="사전을 펼치는 중")
    open_loader.click()
    expect(loader).to_be_visible()
    assert loader.bounding_box() == {"x": 0, "y": 0, **page.viewport_size}
    assert loader.evaluate("""el => el.getAnimations({subtree: true}).some(animation =>
        animation.effect.getTiming().iterations === Infinity)""")
    page.keyboard.press("Escape")
    expect(loader).to_be_hidden()
    page.emulate_media(reduced_motion="reduce")
    page.set_viewport_size({"width": 320, "height": 640})
    open_loader.click()
    expect(loader).to_be_visible()
    assert not loader.evaluate("el => el.getAnimations({subtree: true}).some(a => a.playState === 'running')")
    section.get_by_role("button", name="닫기").click()
    expect(loader).to_be_hidden()
    for example in section.locator("details").all():
        example.locator("summary").click()
        status = example.get_by_role("status")
        expect(status).to_be_visible()
        assert not status.evaluate("el => el.getAnimations({subtree: true}).length")
        assert page.evaluate("document.documentElement.scrollWidth") == 320
        example.locator("summary").click()


def check_copy(page: Page) -> None:
    # Keep the user's clipboard intact and control when the write settles.
    page.evaluate("""() => {
        window.writes = [];
        Object.defineProperty(navigator, "clipboard", { value: {
            writeText(text) {
                window.writes.push(text);
                return new Promise((resolve, reject) => {
                    window.finish = resolve;
                    window.deny = reject;
                });
            }
        }});
    }""")
    copy = page.get_by_role("button", name="요청문 복사")
    copy.click()
    page.get_by_role("button", name="복사 중…").click()
    prompt = page.locator("p").filter(has_text="[상품 목록]").inner_text()
    assert page.evaluate("window.writes") == [prompt]
    page.evaluate("window.finish()")
    expect(page.get_by_role("button", name="복사 완료")).to_be_focused()
    expect(copy).to_be_visible(timeout=3500)

    copy.click()
    page.evaluate("window.deny(new Error('denied'))")
    retry = page.get_by_role("button", name="다시 시도")
    expect(retry).to_be_focused()
    expect(page.get_by_text("복사할 수 없어요.", exact=False)).to_be_visible()
    retry.click()
    page.evaluate("window.finish()")
    expect(page.get_by_role("button", name="복사 완료")).to_be_visible()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", default=3000, type=int)
    options = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            page = browser.new_page(base_url=f"http://127.0.0.1:{options.port}")
            errors = []
            page.on("pageerror", lambda err: errors.append(str(err)))
            check_layout(page, "/")
            check_layout(page, "/design-system")
            check_controls(page)
            check_copy(page)
            check_loading(page)
            expect(page.get_by_role("button", name="초기화")).to_have_css("transition-duration", "0s")
            assert not errors, errors
            print("Design system checks passed.")
        finally:
            browser.close()
