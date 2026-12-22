"""Exercise personal lists, shared comparisons, theme choice and link copy."""
from playwright.sync_api import Page, expect


def check_personal_features(page: Page) -> None:
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto('/terms', wait_until='networkidle')
    first = page.get_by_role('button', name='바텀 시트 즐겨찾기')
    first.click()
    expect(first).to_have_attribute("aria-pressed", "true")
    page.get_by_role('link', name="바텀 시트 Bottom Sheet").click()
    expect(page.get_by_role("heading", level=1)).to_contain_text("바텀 시트")
    expect(first).to_have_attribute("aria-pressed", "true")
    page.goto('/terms/drawer', wait_until="networkidle")
    page.get_by_role('button', name='드로어 즐겨찾기').click()
    page.locator("header").get_by_role("button", name="메뉴 열기").click()
    page.locator('header a[href="/bookmarks"]').click()
    expect(page.get_by_role("heading", level=1)).to_contain_text("2개")
    page.reload(wait_until="networkidle")
    first.click()
    expect(page.get_by_role("heading", level=1)).to_contain_text("1개")
    page.once("dialog", lambda d: d.dismiss())
    page.get_by_role("button", name="전체 삭제").click()
    expect(page.get_by_role("heading", level=1)).to_contain_text("1개")
    page.once("dialog", lambda d: d.accept())
    page.get_by_role("button", name="전체 삭제").click()
    expect(page.get_by_text("저장한 용어가 없어요")).to_be_visible()

    page.goto("/compare", wait_until="networkidle")
    expect(page.get_by_role("navigation", name="비교 주제").get_by_role("link")).to_have_count(8)
    page.get_by_role("link", name="직접 비교").click()
    page.get_by_label("첫 번째 용어 검색").fill("바텀")
    page.get_by_label("첫 번째 용어 선택").select_option("bottom-sheet")
    page.get_by_label("두 번째 용어 선택").select_option("bottom-sheet")
    expect(page.get_by_role("button", name="비교하기")).to_be_disabled()
    page.get_by_label("두 번째 용어 검색").fill("toast")
    page.get_by_label("두 번째 용어 선택").select_option("toast")
    page.get_by_role("button", name="비교하기").click()
    expect(page.locator("main figure")).to_have_count(2)
    page.get_by_role("link", name="순서 바꾸기").click()
    expect(page.locator("main h2").first).to_contain_text("토스트")
    page.reload(wait_until="networkidle")
    expect(page.locator("main h2").last).to_contain_text("바텀 시트")
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: {writeText: async t => window.copied=t}})")
    page.get_by_role("button", name="링크 복사").click()
    assert page.evaluate("window.copied") == page.url
    page.get_by_role("button", name="초기화").click()
    expect(page.locator("main figure")).to_have_count(0)
    page.get_by_role("link", name="추천 비교").click()
    expect(page.locator("main figure")).to_have_count(2)

    page.emulate_media(color_scheme='dark')
    page.goto('/terms', wait_until='networkidle')

    def scheme() -> str:
        return page.evaluate("getComputedStyle(document.documentElement).colorScheme")

    assert scheme() == "dark"
    page.get_by_role("button", name="현재 시스템 테마").click()
    assert scheme() == "light"
    page.get_by_role("button", name="현재 라이트 테마").click()
    page.emulate_media(color_scheme="light")
    page.reload(wait_until="networkidle")
    assert scheme() == "dark"
    page.get_by_role("button", name="현재 다크 테마").click()
    page.goto("/terms/toast?q=hidden&category=feedback", wait_until="networkidle")
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: {writeText: async t => window.copied=t}})")
    page.get_by_role("button", name="링크 복사").click()
    assert page.evaluate("window.copied === location.origin + '/terms/toast'")
    page.goto("/terms/drawer", wait_until="networkidle")
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: undefined})")
    page.get_by_role("button", name="링크 복사").click()
    expect(page.get_by_label("이 주소를 직접 복사해 주세요.")).to_have_value(page.url)
