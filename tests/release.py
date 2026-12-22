"""Check the running UIlingo release on localhost with Chromium, Firefox and WebKit."""

import argparse
import json
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright

from term_detail import check_clipboard, check_detail, check_practices
from personal_features import check_personal_features
from term_search import check_gallery, check_search, check_suggestions, check_position


def verify_routes(page, origin):
    request = page.request
    xml = request.get("/sitemap.xml")
    assert xml.ok, xml.status
    urls = [element.text for element in ElementTree.fromstring(xml.body()).findall(".//{*}loc")]
    assert len(set(urls)) == len(urls) == 103
    assert f"Sitemap: {origin}/sitemap.xml" in request.get("/robots.txt").text()
    assert request.get("/design-system").status == 404
    assert request.get("/terms/unknown").status == 404
    image = request.get("/uilingo-og.png")
    assert image.ok and image.headers["content-type"].startswith("image/png")
    # PNG IHDR width and height.
    assert int.from_bytes(image.body()[16:20], "big") == 1200
    assert int.from_bytes(image.body()[20:24], "big") == 630
    paths = {urlsplit(url).path for url in urls}
    assert {"/", "/terms", "/compare"} <= paths
    assert sum(path.startswith("/terms/") for path in paths) == 100

    prompts = set()
    for url in urls:
        path = urlsplit(url).path
        assert url == origin + path, url
        response = page.goto(path, wait_until="load")
        assert response.status == 200, (path, response.status)
        expect(page.locator("link[rel=canonical]")).to_have_attribute("href", url.rstrip("/"))
        image_url = path.replace("/terms/", "/og/") if path.startswith("/terms/") else "/uilingo-og.png"
        expect(page.locator("meta[property='og:image']")).to_have_attribute("content", origin + image_url)
        expect(page.locator("meta[name='twitter:image']")).to_have_attribute("content", origin + image_url)
        if not path.startswith("/terms/"):
            continue
        expect(page.get_by_role("heading", level=1)).to_be_visible()
        heading = page.locator("h1")
        ko = heading.evaluate("el => el.firstChild.textContent.trim()")
        en = heading.locator("span[lang=en]").inner_text()
        expect(page).to_have_title(f"{ko} ({en}) | UIlingo")
        entry = json.loads(page.locator("script[type='application/ld+json']").text_content())
        assert entry["@type"] == "DefinedTerm" and entry["name"] == ko and entry["url"] == url
        assert entry["inDefinedTermSet"]["url"] == origin + "/terms" and en in entry["alternateName"]
        card = request.get(image_url)
        assert card.ok and card.headers["content-type"].startswith("image/png"), path
        assert int.from_bytes(card.body()[16:20], "big") == 1200 and int.from_bytes(card.body()[20:24], "big") == 630
        prompt = page.locator("p.whitespace-pre-wrap").inner_text()
        assert "[" in prompt and prompt.count("[") == prompt.count("]") and prompt not in prompts, path
        prompts.add(prompt)
        assert page.locator("main a[href^='https://']").count() >= 1, path
        for link in page.locator("main a[href^='/terms/']").all():
            assert urlsplit(link.get_attribute("href")).path in paths
    print(f"Verified {len(urls)} canonical routes and {len(prompts)} unique prompts.", flush=True)


def verify_comparisons(page):
    page.set_viewport_size({"width": 1280, "height": 960})
    nav = page.get_by_role("navigation", name="비교 주제")
    topics = nav.get_by_role("link")
    expect(topics).to_have_count(8)
    expect(page.locator("header [aria-current=page]")).to_have_css("color", "rgb(51, 79, 225)")
    for selector in ("header a[href='/']", "main", "h1", "footer .type-wordmark"):
        assert page.locator(selector).first.bounding_box()["x"] == 228
    assert nav.bounding_box()["width"] == 824
    seen = set()
    for topic in topics.all():
        href = topic.get_attribute("href")
        topic.click()
        expect(topic).to_have_attribute("aria-current", "page")
        expect(topic).to_have_css("background-color", "rgb(233, 238, 255)")
        expect(page).to_have_url(urljoin(page.url, href))
        terms = page.locator("main a[href^='/terms/']")
        expect(terms).to_have_count(2)
        slugs = [link.get_attribute("href").split("/")[-1] for link in terms.all()]
        assert href == "/compare?pair=" + "-".join(slugs)
        expect(page.get_by_role("list", name="출처").get_by_role("link")).to_have_count(2)
        previews = page.locator("main figure > svg")
        expect(previews).to_have_count(2)
        assert previews.first.bounding_box()["y"] == previews.last.bounding_box()["y"]
        for preview in previews.all():
            preview.scroll_into_view_if_needed()
            expect(preview).to_have_attribute("data-active", "")
            page.wait_for_function("svg => svg.getAnimations({subtree:true}).length > 0", arg=preview.element_handle())
        prompt = page.get_by_role("heading", name="AI에게 이렇게 말해 보세요").locator("..").locator("p").inner_text()
        assert prompt.strip() and prompt not in seen
        seen.add(prompt)
    nav.get_by_role("link", name="토스트와 스낵바").click()
    page.get_by_role("link", name="스낵바 상세 보기").click()
    expect(page.get_by_role("heading", level=1)).to_contain_text("스낵바")
    page.get_by_role("link", name="토스트와 스낵바 비교").click()
    expect(nav.get_by_role("link", name="토스트와 스낵바")).to_have_attribute("aria-current", "page")


def verify_early_input(browser, urls, width):
    # Simulate text entered into the server-rendered field before React takes over.
    page = browser.new_page(**urls, viewport={"width": width, "height": 820})
    try:
        page.add_init_script("""(() => {
            const observer = new MutationObserver(() => {
                const input = document.querySelector('form[action="/terms"] input[name=q]');
                if (!input) return;
                observer.disconnect();
                input.value = "아래에서 올라오는 패널";
                input.dispatchEvent(new Event('input', { bubbles: true }));
            });
            observer.observe(document, {childList: true, subtree: true});
        })()""")
        page.goto("/", wait_until="networkidle")
        field = page.get_by_role("combobox", name="용어 검색")
        expect(field).to_have_attribute("aria-keyshortcuts", "/ Control+k Meta+k")
        expect(field).to_have_value("아래에서 올라오는 패널")
        expect(page.get_by_role("button", name="검색어 지우기")).to_be_visible()
        field.press("Enter")
        expect(page.get_by_role("region", name="검색 결과 1개")).to_be_visible()
    finally:
        page.close()


def verify_journey(page):
    page.goto("/", wait_until="networkidle")
    field = page.get_by_role("combobox", name="용어 검색")
    expect(field).to_have_attribute("aria-keyshortcuts", "/ Control+k Meta+k")
    field.fill("아래에서 올라오는 패널")
    expect(field).to_have_value("아래에서 올라오는 패널")
    expect(field).to_have_attribute("aria-expanded", "true")
    field.press("Enter")
    expect(page.get_by_role("region", name="검색 결과 1개")).to_be_visible()
    page.get_by_role("link", name="바텀 시트 Bottom Sheet").click()
    page.get_by_role("link", name="바텀 시트와 드로어 비교").click()
    expect(page.get_by_role("heading", name="열리는 위치와 역할을 함께 보세요.")).to_be_visible()
    page.get_by_role("link", name="모달과 다이얼로그", exact=True).click()
    expect(page.get_by_role("heading", name="한 창이 모달이면서 다이얼로그일 수 있어요.")).to_be_visible()
    page.reload(wait_until="networkidle")
    expect(page.get_by_role("link", name="모달과 다이얼로그", exact=True)).to_have_attribute("aria-current", "page")
    page.go_back()
    expect(page.get_by_role("heading", name="열리는 위치와 역할을 함께 보세요.")).to_be_visible()
    page.goto("/compare?pair=unknown", wait_until="networkidle")
    expect(page.get_by_role("link", name="모달과 다이얼로그", exact=True)).to_have_attribute("aria-current", "page")
    for width in (320, 360, 768, 1440):
        page.set_viewport_size({"width": width, "height": 800})
        assert page.evaluate("document.documentElement.scrollWidth") == width, width


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=3210)
    parser.add_argument("--origin", default="http://localhost:3210", help="SITE_URL used at build time")
    parser.add_argument("--browser", choices=["all", "chromium", "firefox", "webkit"], default="all")
    args = parser.parse_args()
    urls = {"base_url": f"http://127.0.0.1:{args.port}", "locale": "ko-KR"}
    with sync_playwright() as pw:
        expect.set_options(timeout=15000)
        for engine in ("chromium", "firefox", "webkit"):
            if args.browser not in ("all", engine):
                continue
            browser = getattr(pw, engine).launch(headless=True)
            try:
                page = browser.new_page(**urls)
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                for width in [390, 1280]:
                    verify_early_input(browser, urls, width)
                verify_journey(page)
                verify_comparisons(page)
                check_suggestions(page)
                check_practices(page)
                check_detail(page)
                if engine == "chromium":
                    check_clipboard(page)
                    page.set_viewport_size({"width": 1440, "height": 900})
                    check_search(page)
                    check_gallery(page)
                    check_position(page)
                    check_personal_features(page)
                    verify_routes(page, args.origin.rstrip("/"))
                assert not errors, errors
                print(engine, "release checks passed", flush=True)
            finally:
                browser.close()
