"""Check the running UIlingo release on localhost with Chromium, Firefox and WebKit."""

import argparse
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright

from term_detail import check_clipboard, check_detail, check_practices
from term_search import check_gallery, check_search, check_suggestions


def verify_routes(page, origin):
    request = page.request
    xml = request.get("/sitemap.xml")
    assert xml.ok, xml.status
    urls = [element.text for element in ElementTree.fromstring(xml.body()).findall(".//{*}loc")]
    assert len(set(urls)) == len(urls) == 34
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
    assert sum(path.startswith("/terms/") for path in paths) == 31

    prompts = set()
    for url in urls:
        path = urlsplit(url).path
        assert url == origin + path, url
        response = page.goto(path, wait_until="load")
        assert response.status == 200, (path, response.status)
        expect(page.locator("link[rel=canonical]")).to_have_attribute("href", url.rstrip("/"))
        expect(page.locator("meta[property='og:image']")).to_have_attribute("content", origin + "/uilingo-og.png")
        if not path.startswith("/terms/"):
            continue
        expect(page.get_by_role("heading", level=1)).to_be_visible()
        heading = page.locator("h1")
        ko = heading.evaluate("el => el.firstChild.textContent.trim()")
        en = heading.locator("span[lang=en]").inner_text()
        expect(page).to_have_title(f"{ko} ({en}) | UIlingo")
        prompt = page.locator("p.whitespace-pre-wrap").inner_text()
        assert "[" in prompt and prompt.count("[") == prompt.count("]") and prompt not in prompts, path
        prompts.add(prompt)
        assert page.locator("main a[href^='https://']").count() >= 1, path
        for link in page.locator("main a[href^='/terms/']").all():
            assert urlsplit(link.get_attribute("href")).path in paths
    print(f"Verified {len(urls)} canonical routes and {len(prompts)} unique prompts.", flush=True)


def verify_journey(page):
    page.goto("/", wait_until="networkidle")
    field = page.get_by_role("combobox", name="용어 검색")
    field.fill("아래에서 올라오는 패널")
    expect(field).to_have_value("아래에서 올라오는 패널")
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
                verify_journey(page)
                check_suggestions(page)
                check_practices(page)
                check_detail(page)
                if engine == "chromium":
                    check_clipboard(page)
                    page.set_viewport_size({"width": 1440, "height": 900})
                    check_search(page)
                    check_gallery(page)
                    verify_routes(page, args.origin.rstrip("/"))
                assert not errors, errors
                print(engine, "release checks passed", flush=True)
            finally:
                browser.close()
