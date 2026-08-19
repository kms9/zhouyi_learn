import { idFromBinary, trigramFromNumber } from "./king-wen";
import { isChanging, linesToBinary, relatingLines } from "./lines";
import type { CastMethod, CastResult, LineValue } from "./types";

function randInt(max: number): number {
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0]! % max;
  }
  return Math.floor(Math.random() * max);
}

/** 字/乾面 = 阳 3，背 = 阴 2。三钱：9 老阳、8 少阴、7 少阳、6 老阴。各 1/8、3/8、3/8、1/8。 */
export function tossThreeCoins(): { faces: Array<"yang" | "yin">; value: LineValue } {
  const faces: Array<"yang" | "yin"> = [
    randInt(2) === 0 ? "yang" : "yin",
    randInt(2) === 0 ? "yang" : "yin",
    randInt(2) === 0 ? "yang" : "yin",
  ];
  const sum = faces.reduce<number>((n, f) => n + (f === "yang" ? 3 : 2), 0);
  return { faces, value: sum as LineValue };
}

/**
 * 大衍筮法：49 策，三变成爻。
 * 概率：老阴 1/16、少阳 5/16、少阴 7/16、老阳 3/16。
 */
function dayanChange(stalks: number): { remainder: number; remaining: number } {
  const left = 1 + randInt(stalks - 2);
  const right = stalks - left;
  const hang = 1;
  const rightAfter = right - hang;
  const remLeft = left % 4 === 0 ? 4 : left % 4;
  const remRight = rightAfter % 4 === 0 ? 4 : rightAfter % 4;
  const remainder = hang + remLeft + remRight;
  return { remainder, remaining: stalks - remainder };
}

export function castYarrowLine(): { value: LineValue; remainders: number[]; leftover: number } {
  let stalks = 49;
  const remainders: number[] = [];
  for (let i = 0; i < 3; i += 1) {
    const step = dayanChange(stalks);
    remainders.push(step.remainder);
    stalks = step.remaining;
  }
  const value = (stalks / 4) as LineValue;
  return { value, remainders, leftover: stalks };
}

export function castYarrowHexagram(): LineValue[] {
  return Array.from({ length: 6 }, () => castYarrowLine().value);
}

export function castCoinHexagram(): LineValue[] {
  return Array.from({ length: 6 }, () => tossThreeCoins().value);
}

/**
 * 梅花易数：上卦 = a % 8，下卦 = b % 8，动爻 = (a+b[+c]) % 6。
 * 余 0 视为 8 / 6。
 */
export function castFromNumbers(a: number, b: number, c?: number): LineValue[] {
  const upperN = a % 8 === 0 ? 8 : a % 8;
  const lowerN = b % 8 === 0 ? 8 : b % 8;
  const sum = a + b + (c ?? 0);
  const moving = sum % 6 === 0 ? 6 : sum % 6;
  const lower = trigramFromNumber(lowerN).binary;
  const upper = trigramFromNumber(upperN).binary;
  const bits = (lower + upper).split("");
  return bits.map((bit, i) => {
    const yang = bit === "1";
    const pos = i + 1;
    if (pos !== moving) return yang ? 7 : 8;
    return yang ? 9 : 6;
  });
}

export function castFromClock(date = new Date()): {
  lines: LineValue[];
  a: number;
  b: number;
  hour: number;
} {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours() || 24;
  const a = month + day;
  const b = a + hour;
  return { lines: castFromNumbers(a, b, hour), a, b, hour };
}

export function buildCast(method: CastMethod, lines: LineValue[]): CastResult {
  if (lines.length !== 6) throw new Error("A hexagram needs six lines.");
  const primaryId = idFromBinary(linesToBinary(lines));
  const changingPositions = lines
    .map((value, i) => (isChanging(value) ? i + 1 : 0))
    .filter((n) => n > 0);
  const relatingId =
    changingPositions.length === 0 ? null : idFromBinary(linesToBinary(relatingLines(lines)));
  return { method, lines, primaryId, relatingId, changingPositions };
}
