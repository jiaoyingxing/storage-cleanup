import assert from "node:assert/strict";
import test from "node:test";
import { isHostViewAction } from "../src/view/view-header";

function labels(
  overrides: Partial<{
    ariaLabel: string | null;
    title: string | null;
    dataTooltip: string | null;
    ariaDescription: string | null;
  }> = {}
) {
  return {
    ariaLabel: null,
    title: null,
    dataTooltip: null,
    ariaDescription: null,
    ...overrides
  };
}

test("host more-options action is recognized in both host languages", () => {
  assert.equal(
    isHostViewAction(labels({ ariaLabel: "更多选项" }), [
      "clickable-icon",
      "view-action"
    ]),
    true
  );
  assert.equal(
    isHostViewAction(labels({ title: "More options" }), [
      "clickable-icon",
      "view-action"
    ]),
    true
  );
});

test("host bookmark action is recognized by class or label", () => {
  assert.equal(
    isHostViewAction(labels(), ["clickable-icon", "view-action", "mod-bookmark"]),
    true
  );
  assert.equal(
    isHostViewAction(labels({ ariaLabel: "书签" }), [
      "clickable-icon",
      "view-action"
    ]),
    true
  );
  assert.equal(
    isHostViewAction(labels({ dataTooltip: "Bookmark" }), [
      "clickable-icon",
      "view-action"
    ]),
    true
  );
});

test("plugin's own action is never treated as a host action", () => {
  assert.equal(
    isHostViewAction(labels({ ariaLabel: "重新扫描" }), [
      "clickable-icon",
      "view-action",
      "storage-cleanup-view-action"
    ]),
    false
  );
});

test("unrelated labels and actions are left alone", () => {
  assert.equal(
    isHostViewAction(labels({ ariaLabel: "复制路径" }), [
      "clickable-icon",
      "view-action"
    ]),
    false
  );
  assert.equal(isHostViewAction(labels(), ["clickable-icon", "view-action"]), false);
});
