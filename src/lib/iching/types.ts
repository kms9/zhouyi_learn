export type LineValue = 6 | 7 | 8 | 9;
export type LineKind = "old-yin" | "young-yang" | "young-yin" | "old-yang";
export type Polarity = "yin" | "yang";

export type CastMethod = "coins" | "yarrow" | "numbers" | "browse";

export type HexagramCard = {
  id: number;
  name: string;
  symbol: string;
  theme: string;
  verb: string;
  tension: string;
  situation: string;
  diagnosis: string;
  observe: string;
  signals: string;
  action: string;
  risk: string;
  reminder: string;
  cannotInfer: string;
  confusedWith: string;
  distinction: string;
  classical: string;
  path: string;
  reflections: [string, string, string, string, string];
  binary: string;
};

export type LineRecord = {
  position: 1 | 2 | 3 | 4 | 5 | 6;
  value: LineValue;
  kind: LineKind;
  polarity: Polarity;
  changing: boolean;
  label: string;
  role: string;
  hint: string;
};

export type CastResult = {
  method: CastMethod;
  lines: LineValue[];
  primaryId: number;
  relatingId: number | null;
  changingPositions: number[];
};

export type ReadingFocus =
  | "primary-only"
  | "primary-one-line"
  | "primary-two-lines"
  | "both-equal"
  | "relating-two-stable"
  | "relating-one-stable"
  | "all-change";

export type Interpretation = {
  focus: ReadingFocus;
  title: string;
  summary: string;
  primaryWeight: "main" | "equal" | "support";
  relatingWeight: "hidden" | "support" | "equal" | "main";
};

export type Verdict = "unverified" | "holds" | "partial" | "no";
