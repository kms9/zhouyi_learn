import { buildCast } from "./iching/cast";
import type { CastMethod, CastResult, LineValue } from "./iching/types";

const KEY = "guanxiang.cast";

export type StoredCast = {
  question: string;
  method: CastMethod;
  lines: LineValue[];
  createdAt: string;
};

export type CastSearch = {
  m: CastMethod;
  l: string;
  q?: string;
};

export function persistCast(cast: StoredCast) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(cast));
}

export function loadCast(): StoredCast | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredCast;
  } catch {
    return null;
  }
}

export function toCastSearch(cast: StoredCast): CastSearch {
  const search: CastSearch = {
    m: cast.method,
    l: cast.lines.join(""),
  };
  if (cast.question.trim()) search.q = cast.question.trim();
  return search;
}

export function encodeCastSearch(cast: StoredCast): string {
  const params = new URLSearchParams();
  const search = toCastSearch(cast);
  params.set("m", search.m);
  params.set("l", search.l);
  if (search.q) params.set("q", search.q);
  return params.toString();
}

export function parseCastSearch(search: Record<string, unknown>): StoredCast | null {
  const method = search.m;
  const linesRaw =
    typeof search.l === "string"
      ? search.l
      : typeof search.l === "number" && Number.isFinite(search.l)
        ? String(search.l)
        : "";
  if (
    (method !== "coins" &&
      method !== "yarrow" &&
      method !== "numbers" &&
      method !== "browse") ||
    !/^[6-9]{6}$/.test(linesRaw)
  ) {
    return null;
  }
  return {
    method,
    lines: linesRaw.split("").map((n) => Number(n) as LineValue),
    question: typeof search.q === "string" ? search.q : "",
    createdAt: new Date().toISOString(),
  };
}

export function toCastResult(cast: StoredCast): CastResult {
  return buildCast(cast.method, cast.lines);
}
