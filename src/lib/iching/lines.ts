import type { LineKind, LineRecord, LineValue, Polarity } from "./types";

export const LINE_ROLES: Record<LineRecord["position"], { label: string; role: string; hint: string }> =
  {
    1: {
      label: "初爻",
      role: "起步位",
      hint: "局面刚开始：基础、动机、尚未显现的那一步。",
    },
    2: {
      label: "二爻",
      role: "内部位",
      hint: "自己的方法、内部条件和尚未对外的部分。",
    },
    3: {
      label: "三爻",
      role: "过渡位",
      hint: "从内向外的交界，最容易摇摆和用力过猛。",
    },
    4: {
      label: "四爻",
      role: "入公位",
      hint: "开始面对外部规则、他人和公开场合。",
    },
    5: {
      label: "五爻",
      role: "核心位",
      hint: "当前局面的主位，通常对应关键判断或关键责任。",
    },
    6: {
      label: "上爻",
      role: "收束位",
      hint: "结束、过度或需要收敛的一端。",
    },
  };

export function lineKind(value: LineValue): LineKind {
  switch (value) {
    case 6:
      return "old-yin";
    case 7:
      return "young-yang";
    case 8:
      return "young-yin";
    case 9:
      return "old-yang";
  }
}

export function linePolarity(value: LineValue): Polarity {
  return value === 7 || value === 9 ? "yang" : "yin";
}

export function isChanging(value: LineValue): boolean {
  return value === 6 || value === 9;
}

export function flippedValue(value: LineValue): 7 | 8 {
  if (value === 6) return 7;
  if (value === 9) return 8;
  return value === 7 ? 7 : 8;
}

export function describeLine(value: LineValue): string {
  switch (value) {
    case 6:
      return "老阴 · 变";
    case 7:
      return "少阳 · 静";
    case 8:
      return "少阴 · 静";
    case 9:
      return "老阳 · 变";
  }
}

export function toLineRecord(position: LineRecord["position"], value: LineValue): LineRecord {
  const meta = LINE_ROLES[position];
  return {
    position,
    value,
    kind: lineKind(value),
    polarity: linePolarity(value),
    changing: isChanging(value),
    label: meta.label,
    role: meta.role,
    hint: meta.hint,
  };
}

export function linesToBinary(lines: LineValue[]): string {
  return lines.map((v) => (linePolarity(v) === "yang" ? "1" : "0")).join("");
}

export function relatingLines(lines: LineValue[]): LineValue[] {
  return lines.map((v) => (isChanging(v) ? flippedValue(v) : v));
}
