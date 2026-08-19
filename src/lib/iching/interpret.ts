import type { Interpretation, ReadingFocus } from "./types";

export function interpretCast(changingCount: number, primaryId: number, relatingId: number | null): Interpretation {
  if (changingCount === 0) {
    return {
      focus: "primary-only",
      title: "六爻皆静",
      summary:
        "没有变爻。先把本卦整张卡当成当前学习局面的假设，不要另外发明一个“未来卦”。是否成立，要回到记录、行为和产出里验证。",
      primaryWeight: "main",
      relatingWeight: "hidden",
    };
  }
  if (changingCount === 1) {
    return {
      focus: "primary-one-line",
      title: "一爻动",
      summary:
        "本卦仍是主假设。那一个变爻标出局面里正在松动的位置：先看这个爻位在问什么，再把之卦当作若该处翻转后可能滑向的情境。",
      primaryWeight: "main",
      relatingWeight: "support",
    };
  }
  if (changingCount === 2) {
    return {
      focus: "primary-two-lines",
      title: "二爻动",
      summary:
        "本卦为主。两个变爻里，位置更高的那一爻是主松动点，较低的一爻是辅线。之卦提示这两处同时翻转后的去向。",
      primaryWeight: "main",
      relatingWeight: "support",
    };
  }
  if (changingCount === 3) {
    return {
      focus: "both-equal",
      title: "三爻动",
      summary:
        "本卦与之卦要并读：本卦是当前局面，之卦是正在形成的局面。仍以本卦的诊断为先，再用之卦检查自己是不是已经滑向下一张卡。",
      primaryWeight: "equal",
      relatingWeight: "equal",
    };
  }
  if (changingCount === 4) {
    return {
      focus: "relating-two-stable",
      title: "四爻动",
      summary:
        "变化已经过半，阅读重心转到之卦。本卦里两个不变的爻位，是你仍守得住的锚点；先问这两个位置还稳不稳，再读之卦的整张卡。",
      primaryWeight: "support",
      relatingWeight: "main",
    };
  }
  if (changingCount === 5) {
    return {
      focus: "relating-one-stable",
      title: "五爻动",
      summary:
        "几乎整卦都在变。之卦是主假设；本卦唯一不变的爻位，是你还没放弃的那一点。先确认这一点是否仍值得守，再看之卦。",
      primaryWeight: "support",
      relatingWeight: "main",
    };
  }

  if (primaryId === 1 && relatingId === 2) {
    return {
      focus: "all-change",
      title: "乾之坤 · 用九",
      summary:
        "六爻皆变。行动势能整体翻转为承载。不要争当唯一主导，让已经发动的系统自己运行，并检查自己是否过亢。",
      primaryWeight: "support",
      relatingWeight: "main",
    };
  }
  if (primaryId === 2 && relatingId === 1) {
    return {
      focus: "all-change",
      title: "坤之乾 · 用六",
      summary:
        "六爻皆变。承接整体翻转为发动。长久守正的阶段结束了，局面要求你从承载转为行动，但仍要保持可验证的边界。",
      primaryWeight: "support",
      relatingWeight: "main",
    };
  }
  return {
    focus: "all-change" satisfies ReadingFocus,
    title: "六爻皆变",
    summary:
      "本卦的每一个位置都在翻转。阅读重心在之卦：把之卦整张卡当作局面改写后的新假设，本卦只用来对照“刚才还站在哪里”。",
    primaryWeight: "support",
    relatingWeight: "main",
  };
}
