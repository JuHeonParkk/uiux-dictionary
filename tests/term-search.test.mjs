import assert from "node:assert/strict";
import test from "node:test";
import { homeExamples, terms } from "../src/data/terms.ts";
import { createTermSearch, getSearchData, termsHref, matchRange } from "../src/lib/search.ts";

const data = getSearchData(terms);
const search = createTermSearch(data);
const slugs = (entries) => entries.map((term) => term.slug);

test("전체와 분류별 갤러리는 발행 순서를 유지한다", () => {
  assert.equal(search().matches.length, 100);
  assert.deepEqual(slugs(search().matches).slice(0, 3), ["bottom-sheet", "drawer", "accordion"]);
  assert.deepEqual(search("   ", "invalid").matches, data.items);
  const filtered = search("", "overlay");
  assert.equal(filtered.matches.length, 9);
  assert.deepEqual(filtered.matches, data.items.filter((term) => term.category === "overlay"));
  assert.deepEqual(filtered.suggestions, []);
});

test("모든 용어의 한영 이름, 별칭과 일상 표현으로 해당 용어를 먼저 찾는다", () => {
  for (const term of terms) {
    for (const q of [term.nameKo, term.nameEn, ...term.aliases, ...term.searchPhrases]) {
      const { matches } = search(q);
      assert.equal(matches[0]?.slug, term.slug, q);
      assert.equal(new Set(slugs(matches)).size, matches.length, q);
    }
  }
});

test("입력 예시와 문장 안의 일상 표현을 인식하고 표기는 유지한다", () => {
  for (const [query, expected] of [
    [" Bottom-SHEET  ", "bottom-sheet"], ["바텀시트", "bottom-sheet"],
    ["아래에서 올라오는 패널을 만들어줘", "bottom-sheet"],
    ["잠깐 뜨는 알림", "toast"], ["잠깐 떴다 사라지는 알림", "toast"],
    ["상단 경로", "breadcrumb"], ["검색 결과 0개", "empty-state"],
    ["빙글빙글 도는 버튼", undefined], ["Bottom Sheet으로 만들어줘", undefined],
  ]) {
    assert.equal(search(query).matches[0]?.slug, expected, query);
  }
  assert.equal(search("bottomsheet").matches[0].nameEn, "Bottom Sheet");
  assert.deepEqual(search("바텀 시트", "input"), { matches: [], suggestions: [] });
});

test("한영 이름, 별칭, 표현, 부분 일치 순으로 한 번만 노출하고 동순위는 가나다순이다", () => {
  const items = [
    ["하", "bar", [], ["찾기 기능"]],
    ["나", "foo", ["찾기"], ["찾기"]],
    ["가", "baz", [], ["화면 찾기"]],
    ["다", "qux", [], ["찾기"]],
    ["찾기", "find", ["찾기"], ["찾기"]],
  ].map(([nameKo, nameEn, aliases, searchPhrases]) => ({
    ...data.items[0], slug: nameEn, nameKo, nameEn, aliases, searchPhrases,
  }));
  const find = createTermSearch({ items, related: new Map() });
  assert.deepEqual(slugs(find("찾기").matches), ["find", "foo", "qux", "baz", "bar"]);
  assert.deepEqual(find("새로운 찾기 기능입니다").matches.map((term) => term.nameKo), ["나", "다", "찾기", "하"]);
});

test("단일 일치와 추천을 구분하고 추천에도 분류와 중복 제거를 적용한다", () => {
  const { phrase } = homeExamples[0];
  const result = search(phrase);
  assert.deepEqual(slugs(result.matches), ["bottom-sheet"]);
  assert.deepEqual(slugs(result.suggestions), ["drawer", "modal"]);
  const related = new Map([["bottom-sheet", ["bottom-sheet", "missing", "toast", "toast", "drawer", "modal"]]]);
  const find = createTermSearch({ ...data, related });
  assert.deepEqual(slugs(find(phrase).suggestions), ["toast", "drawer"]);
  assert.deepEqual(slugs(find(phrase, "overlay").suggestions), ["drawer", "modal"]);
  assert.deepEqual(find(phrase, "input").suggestions, []);
});

test("초성은 한글 이름과 별칭에 적용하고 검색 위치는 원문 기준이다", () => {
  assert.deepEqual(slugs(search("ㅂㅌ").matches).slice(0, 2), ["button", "bottom-sheet"]);
  assert.equal(search("ㅂㅌ ㅅㅌ").matches[0].slug, "bottom-sheet");
  assert.equal(search("ㅎㄷㅅㅌ").matches[0].slug, "bottom-sheet");
  assert.equal(search("ㅌㅅㅌ", "feedback").matches[0].slug, "toast");
  assert.deepEqual(search("ㅂㅌㅅㅌ", "input").matches, []);
  assert.deepEqual(matchRange("바텀 시트", "ㅂㅌㅅㅌ"), { start: 0, end: 5 });
  assert.deepEqual(matchRange("Bottom Sheet", "m-sh"), { start: 5, end: 9 });
});

test("오타는 결과 수에 포함하지 않고 선택한 분류에서만 교정한다", () => {
  for (const query of ["바텀 시뜨", "바시트", "bottomshet", "bototm sheet", "bottomm sheet"]) {
    const result = search(query);
    assert.equal(result.matches.length, 0, query);
    assert.equal(result.suggestions[0]?.slug, "bottom-sheet", query);
  }
  assert.deepEqual(search("바텀시뜨", "input").suggestions, []);
  assert.deepEqual(search("빙글빙글 도는 버튼").suggestions, []);
});

test("목록 데이터에 상세 본문과 요청문을 싣지 않는다", () => {
  for (const item of data.items) {
    assert.deepEqual(Object.keys(item).sort(),
      ["aliases", "category", "definition", "nameEn", "nameKo", "searchPhrases", "slug"]);
  }
});

test("검색과 상세 이동에 같은 주소 규칙을 적용하고 빈 조건을 생략한다", () => {
  assert.equal(termsHref("   "), "/terms");
  assert.equal(termsHref("", "overlay"), "/terms?category=overlay");
  assert.equal(termsHref("bottom sheet", "overlay"), "/terms?q=bottom+sheet&category=overlay");
  assert.equal(termsHref("A&B + #", "", "toast"), "/terms/toast?q=A%26B+%2B+%23");
});

test("공백과 구분자, 한글 정규화 차이는 같은 검색으로 처리한다", () => {
  assert.equal(search("bottom_sheet"), search("Bottom–Sheet"));
  assert.deepEqual(matchRange("Bottom Sheet", "m_sh"), { start: 5, end: 9 });
  assert.equal(search("바텀 시트".normalize("NFD")).matches[0]?.slug, "bottom-sheet");
  assert.equal(search("아래에서 올라오는 창 만들어 줘").matches[0]?.slug, "bottom-sheet");
  assert.equal(search("옆으로 열리는 메뉴").matches[0]?.slug, "drawer");
  assert.equal(search("아래에서 올라오눈 패널").suggestions[0]?.slug, "bottom-sheet");
  assert.equal(search("아래에서 올라오눈 패널", "input").suggestions.length, 0);
});
