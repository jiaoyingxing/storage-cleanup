/**
 * 宿主 view header 动作识别：只认明确的宿主按钮，不按图标或位置猜。
 *
 * 宿主 1.15 会在插件视图的 header 里追加「书签」（带 `mod-bookmark` 类）
 * 与「更多选项」两个动作；本插件只保留自己的重扫动作，需要在同 leaf 内
 * 压掉这两个。中文 / 英文界面标签都要命中，宿主改词时宁可漏隐藏也不误伤。
 */
export interface ViewActionLabels {
  ariaLabel: string | null;
  title: string | null;
  dataTooltip: string | null;
  ariaDescription: string | null;
}

const HOST_ACTION_LABELS = new Set([
  "more options",
  "更多选项",
  "bookmark",
  "书签"
]);

export function isHostViewAction(
  labels: ViewActionLabels,
  classNames: string[]
): boolean {
  // 本插件自己的动作先放行，避免标签撞车时把重扫按钮也藏掉。
  if (classNames.includes("storage-cleanup-view-action")) return false;
  if (classNames.includes("mod-bookmark")) return true;
  return [
    labels.ariaLabel,
    labels.title,
    labels.dataTooltip,
    labels.ariaDescription
  ].some((label) => {
    if (label === null) return false;
    return HOST_ACTION_LABELS.has(label.trim().toLowerCase());
  });
}
