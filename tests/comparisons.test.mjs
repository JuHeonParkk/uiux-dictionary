import assert from "node:assert/strict";
import test from "node:test";
import { comparisonFor, comparisons, pairLabel } from "../src/data/comparisons.ts";
import { findTerm } from "../src/data/terms.ts";

test("발행한 비교 주소마다 두 용어와 각 상세 화면의 비교 링크가 일치한다", () => {
  assert.deepEqual(comparisons.map(({ pair }) => pair), [
    "modal-dialog", "bottom-sheet-drawer", "toast-snackbar", "checkbox-radio-button",
    "tabs-accordion", "tooltip-popover", "select-dropdown-menu", "loading-spinner-skeleton",
  ]);
  for (const topic of comparisons) {
    const slugs = topic.cases.map(({ slug }) => slug);
    assert.equal(slugs.length, 2);
    assert.notEqual(slugs[0], slugs[1]);
    assert.equal(slugs.join("-"), topic.pair);
    for (const slug of slugs) {
      assert.ok(findTerm(slug));
      assert.equal(comparisonFor(slug), topic);
    }
  }
  assert.equal(comparisonFor("whitespace"), undefined);
});

test("비교 주제마다 설명, 사례, AI 요청문과 각 용어의 출처가 있다", () => {
  for (const topic of comparisons) {
    const summary = topic.summary.split("\n");
    assert.equal(summary.length, 2);
    assert.ok(summary.every((line) => line.trim()));
    assert.ok(topic.examplePrompt.trim());
    for (const { slug, question, scene } of topic.cases) {
      assert.ok(scene.trim() && question.trim());
      const source = findTerm(slug).sources[0];
      assert.equal(new URL(source.url).protocol, "https:");
      assert.ok(source.title.trim());
    }
  }
});

test("비교 링크는 첫 용어의 받침에 따라 조사를 붙인다", () => {
  assert.equal(pairLabel(["툴팁", "팝오버"]), "툴팁과 팝오버");
  assert.equal(pairLabel(["체크박스", "라디오 버튼"]), "체크박스와 라디오 버튼");
});
