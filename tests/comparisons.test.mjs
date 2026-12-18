import assert from "node:assert/strict";
import test from "node:test";
import { comparisons } from "../src/data/comparisons.ts";
import { findTerm } from "../src/data/terms.ts";

test("비교 주소, 발행 용어와 양쪽 사례가 일치하고 중복 조합이 없다", () => {
  assert.deepEqual(comparisons.map(({ pair }) => pair), ["modal-dialog", "bottom-sheet-drawer"]);
  const seen = new Set();
  for (const topic of comparisons) {
    const key = [...topic.terms].sort().join("/");
    assert.equal(seen.has(key), false);
    seen.add(key);
    assert.equal(new Set(topic.terms).size, 2);
    assert.equal(topic.cases.length, 2);
    assert.ok(topic.summary.split("\n").length === 2 && topic.examplePrompt.trim());
    topic.cases.forEach(({ preview, scene, question }, index) => {
      assert.ok(findTerm(preview));
      assert.equal(preview, topic.terms[index]);
      assert.ok(scene.trim() && question.trim());
    });
    assert.ok(topic.sources.length > 0);
    for (const source of topic.sources) {
      assert.equal(new URL(source.url).protocol, "https:");
      assert.ok(source.title.trim());
    }
  }
});
