import test from "node:test";
import assert from "node:assert/strict";
import { validateCaptionGroups, renderCaptionGroups } from "../../engines/captions/caption-engine.js";

const valid = [{
  id: "demo",
  start: 0,
  end: 1,
  words: [
    { text: "Hello", start: 0, end: 0.4 },
    { text: "world", start: 0.5, end: 1 }
  ]
}];

test("accepts valid caption timing", () => {
  assert.deepEqual(validateCaptionGroups(valid), []);
});

test("rejects a word with end before start", () => {
  const invalid = [{ words: [{ text: "bad", start: 2, end: 1 }] }];
  assert.ok(validateCaptionGroups(invalid).some(message => message.includes("end must be greater")));
});

test("rejects unordered word timings", () => {
  const invalid = [{ words: [
    { text: "later", start: 1, end: 2 },
    { text: "earlier", start: 0.5, end: 1.5 }
  ] }];
  assert.ok(validateCaptionGroups(invalid).some(message => message.includes("not ordered")));
});

test("renders escaped text and caption word spans", () => {
  const html = renderCaptionGroups([{
    id: "safe",
    start: 0,
    end: 1,
    words: [{ text: "<script>", start: 0, end: 1 }]
  }]);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /caption-word/);
});
