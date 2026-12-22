import assert from "node:assert/strict";
import test from "node:test";
import { categories } from "../src/data/categories.ts";
import { findTerm, homeExamples, terms } from "../src/data/terms.ts";

// 명세서 4.1의 공개 주소와 분류를 고정해 기존 링크가 바뀌거나 누락되는 경우를 찾습니다.
const expected = {
  layout: ["grid", "container", "breakpoint", "gutter", "card", "accordion", "sidebar", "header", "footer", "divider", "carousel", "flexbox", "gap", "padding", "margin", "aspect-ratio", "sticky", "z-index", "overflow", "object-fit"],
  navigation: ["global-navigation", "tabs", "breadcrumb", "pagination", "bottom-navigation", "dropdown-menu", "stepper", "anchor", "hamburger-menu", "link", "toolbar", "menu-button", "tree-view"],
  input: ["text-field", "placeholder", "checkbox", "radio-button", "select", "toggle", "slider", "date-picker", "search-field", "combobox", "button", "spinbutton", "listbox", "file-upload", "textarea", "optgroup", "label", "required"],
  overlay: ["modal", "dialog", "bottom-sheet", "drawer", "tooltip", "popover", "floating-action-button", "lightbox", "context-menu"],
  feedback: ["toast", "snackbar", "loading-spinner", "skeleton", "empty-state", "error-state", "progress-bar", "badge", "banner", "inline-message", "alert", "meter"],
  ux: ["onboarding", "visible-focus", "keyboard-navigation", "progressive-disclosure", "affordance", "feedback", "microinteraction", "usability", "hover", "active", "reduced-motion", "disabled", "readonly", "live-region"],
  design: ["whitespace", "visual-hierarchy", "typography", "design-tokens", "line-height", "letter-spacing", "text-overflow", "font-weight", "border-radius", "box-shadow", "transition", "animation", "transform", "color-scheme"],
};

function checkText(value, field) {
  assert.equal(typeof value, "string", field);
  assert.ok(value.length > 0 && value.trim() === value, field);
}

test("분류와 공개 주소 100개가 일치하고 갤러리 첫 세 용어의 순서를 유지한다", () => {
  assert.deepEqual(categories.map(({ id }) => id), Object.keys(expected));
  assert.deepEqual(categories.map(({ name }) => name), [
    "레이아웃", "탐색", "입력", "오버레이", "상태와 피드백", "UX와 접근성", "디자인 기초",
  ]);
  assert.equal(terms.length, 100);
  assert.equal(new Set(terms.map(({ slug }) => slug)).size, terms.length);
  for (const { id } of categories) {
    const slugs = terms.filter((term) => term.category === id).map(({ slug }) => slug);
    assert.deepEqual(slugs.sort(), [...expected[id]].sort(), id);
  }
  assert.deepEqual(terms.slice(0, 3).map(({ slug }) => slug), ["bottom-sheet", "drawer", "accordion"]);
});

test("각 용어에 설명, 별칭 목록, 일상 표현, 수정 가능한 요청문이 있다", () => {
  for (const term of terms) {
    assert.match(term.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const key of ["nameKo", "nameEn", "definition", "useCase", "example", "comparisons", "prompt"]) {
      checkText(term[key], `${term.slug}.${key}`);
    }
    assert.match(term.prompt, /\[[^\s[\]][^[\]\n]*\]/, term.slug);
    assert.ok(term.searchPhrases.length >= 1, term.slug);
    for (const key of ["aliases", "searchPhrases"]) {
      const values = term[key];
      assert.ok(Array.isArray(values), term.slug);
      assert.equal(new Set(values).size, values.length, term.slug);
      for (const value of values) checkText(value, `${term.slug}.${key}`);
    }
    assert.ok(term.aliases.every((alias) => !term.searchPhrases.includes(alias)), term.slug);
  }
});

test("관련 용어는 자기 자신을 제외한 서로 다른 발행 항목 1~2개다", () => {
  for (const term of terms) {
    assert.equal(findTerm(term.slug), term);
    assert.ok([1, 2].includes(term.relatedSlugs.length), term.slug);
    assert.equal(new Set(term.relatedSlugs).size, term.relatedSlugs.length, term.slug);
    for (const slug of term.relatedSlugs) {
      assert.notEqual(slug, term.slug);
      assert.ok(findTerm(slug), `${term.slug} → ${slug}`);
    }
  }
  assert.equal(findTerm("not-a-published-term"), undefined);
  assert.deepEqual(findTerm("bottom-sheet").relatedSlugs, ["drawer", "modal"]);
});

test("출처에 제목과 HTTPS 주소가 있고 검수일은 유효한 날짜다", () => {
  for (const { slug, sources, updatedAt } of terms) {
    assert.ok(sources.length > 0, slug);
    for (const { title, url } of sources) {
      checkText(title, slug);
      checkText(url, slug);
      assert.equal(new URL(url).protocol, "https:", slug);
    }
    assert.match(updatedAt, /^\d{4}-\d{2}-\d{2}$/, slug);
    assert.equal(new Date(updatedAt).toISOString().slice(0, 10), updatedAt, slug);
  }
});

test("홈 예문은 대상 용어 하나에만 등록되며 기존 검색 표현도 유지한다", () => {
  assert.deepEqual(homeExamples.map(({ term, phrase }) => [term.slug, phrase]), [
    ["bottom-sheet", "아래에서 올라오는 패널"],
    ["toast", "잠깐 뜨는 알림"],
    ["breadcrumb", "상단 경로"],
  ]);
  for (const { term, phrase } of homeExamples) {
    assert.deepEqual(terms.filter((entry) => entry.searchPhrases.includes(phrase)), [term]);
  }
  for (const [slug, phrase] of [
    ["bottom-sheet", "아래에서 뜨는 메뉴"],
    ["bottom-sheet", "밑에서 올라오는 창"],
    ["toast", "잠깐 떴다 사라지는 알림"],
    ["breadcrumb", "홈부터 현재까지 경로"],
    ["accordion", "자주 묻는 질문"],
    ["accordion", "눌러서 펼치는 질문"],
    ["empty-state", "검색 결과 0개"],
  ]) {
    assert.ok(findTerm(slug).searchPhrases.includes(phrase), phrase);
  }
  assert.deepEqual(findTerm("bottom-sheet").aliases, ["하단 시트", "바텀시트"]);
  assert.equal(findTerm("bottom-sheet").prompt.split("\n").length, 2);
});
