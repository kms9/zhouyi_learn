import type { CastMethod, LineValue, Verdict } from "@/lib/iching/types";

const KEY = "guanxiang.readings.v1";
const MAX_ROWS = 80;

export type LocalReading = {
  id: string;
  question: string;
  method: CastMethod;
  linesCsv: string;
  primaryId: number;
  relatingId: number | null;
  notes: string;
  verdict: Verdict;
  reflections: Record<string, string>;
  createdAt: string;
};

export function verdictLabel(value: Verdict) {
  switch (value) {
    case "holds":
      return "成立";
    case "partial":
      return "部分成立";
    case "no":
      return "不成立";
    default:
      return "尚未验证";
  }
}

function empty(): LocalReading[] {
  return [];
}

export function listLocalReadings(): LocalReading[] {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as LocalReading[];
    if (!Array.isArray(parsed)) return empty();
    return parsed.filter((row) => row && typeof row.id === "string" && typeof row.linesCsv === "string");
  } catch {
    return empty();
  }
}

function writeAll(rows: LocalReading[]) {
  window.localStorage.setItem(KEY, JSON.stringify(rows.slice(0, MAX_ROWS)));
}

export function saveLocalReading(input: {
  question: string;
  method: CastMethod;
  lines: LineValue[];
  primaryId: number;
  relatingId: number | null;
  notes?: string;
  verdict?: Verdict;
  reflections?: Record<string, string>;
}): LocalReading {
  const row: LocalReading = {
    id: crypto.randomUUID(),
    question: input.question,
    method: input.method,
    linesCsv: input.lines.join(""),
    primaryId: input.primaryId,
    relatingId: input.relatingId,
    notes: input.notes ?? "",
    verdict: input.verdict ?? "unverified",
    reflections: input.reflections ?? {},
    createdAt: new Date().toISOString(),
  };
  const next = [row, ...listLocalReadings()].slice(0, MAX_ROWS);
  writeAll(next);
  return row;
}

export function deleteLocalReading(id: string) {
  writeAll(listLocalReadings().filter((row) => row.id !== id));
}
