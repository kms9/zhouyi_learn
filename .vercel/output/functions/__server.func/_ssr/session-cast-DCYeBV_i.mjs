import { i as trigramFromNumber, n as idFromBinary } from "./king-wen-D3hfSCEj.mjs";
import { a as relatingLines, i as linesToBinary, r as isChanging } from "./hexagram-glyph-cezAm5BB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/session-cast-DCYeBV_i.js
function randInt(max) {
	if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
		const buf = /* @__PURE__ */ new Uint32Array(1);
		crypto.getRandomValues(buf);
		return buf[0] % max;
	}
	return Math.floor(Math.random() * max);
}
/** 字/乾面 = 阳 3，背 = 阴 2。三钱：9 老阳、8 少阴、7 少阳、6 老阴。各 1/8、3/8、3/8、1/8。 */
function tossThreeCoins() {
	const faces = [
		randInt(2) === 0 ? "yang" : "yin",
		randInt(2) === 0 ? "yang" : "yin",
		randInt(2) === 0 ? "yang" : "yin"
	];
	return {
		faces,
		value: faces.reduce((n, f) => n + (f === "yang" ? 3 : 2), 0)
	};
}
/**
* 大衍筮法：49 策，三变成爻。
* 概率：老阴 1/16、少阳 5/16、少阴 7/16、老阳 3/16。
*/
function dayanChange(stalks) {
	const left = 1 + randInt(stalks - 2);
	const right = stalks - left;
	const hang = 1;
	const rightAfter = right - hang;
	const remLeft = left % 4 === 0 ? 4 : left % 4;
	const remRight = rightAfter % 4 === 0 ? 4 : rightAfter % 4;
	const remainder = hang + remLeft + remRight;
	return {
		remainder,
		remaining: stalks - remainder
	};
}
function castYarrowLine() {
	let stalks = 49;
	const remainders = [];
	for (let i = 0; i < 3; i += 1) {
		const step = dayanChange(stalks);
		remainders.push(step.remainder);
		stalks = step.remaining;
	}
	return {
		value: stalks / 4,
		remainders,
		leftover: stalks
	};
}
/**
* 梅花易数：上卦 = a % 8，下卦 = b % 8，动爻 = (a+b[+c]) % 6。
* 余 0 视为 8 / 6。
*/
function castFromNumbers(a, b, c) {
	const upperN = a % 8 === 0 ? 8 : a % 8;
	const lowerN = b % 8 === 0 ? 8 : b % 8;
	const sum = a + b + (c ?? 0);
	const moving = sum % 6 === 0 ? 6 : sum % 6;
	return (trigramFromNumber(lowerN).binary + trigramFromNumber(upperN).binary).split("").map((bit, i) => {
		const yang = bit === "1";
		if (i + 1 !== moving) return yang ? 7 : 8;
		return yang ? 9 : 6;
	});
}
function castFromClock(date = /* @__PURE__ */ new Date()) {
	const month = date.getMonth() + 1;
	const day = date.getDate();
	const hour = date.getHours() || 24;
	const a = month + day;
	const b = a + hour;
	return {
		lines: castFromNumbers(a, b, hour),
		a,
		b,
		hour
	};
}
function buildCast(method, lines) {
	if (lines.length !== 6) throw new Error("A hexagram needs six lines.");
	const primaryId = idFromBinary(linesToBinary(lines));
	const changingPositions = lines.map((value, i) => isChanging(value) ? i + 1 : 0).filter((n) => n > 0);
	return {
		method,
		lines,
		primaryId,
		relatingId: changingPositions.length === 0 ? null : idFromBinary(linesToBinary(relatingLines(lines))),
		changingPositions
	};
}
var KEY = "guanxiang.cast";
function persistCast(cast) {
	if (typeof window === "undefined") return;
	sessionStorage.setItem(KEY, JSON.stringify(cast));
}
function loadCast() {
	if (typeof window === "undefined") return null;
	const raw = sessionStorage.getItem(KEY);
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function toCastSearch(cast) {
	const search = {
		m: cast.method,
		l: cast.lines.join("")
	};
	if (cast.question.trim()) search.q = cast.question.trim();
	return search;
}
function parseCastSearch(search) {
	const method = search.m;
	const linesRaw = typeof search.l === "string" ? search.l : typeof search.l === "number" && Number.isFinite(search.l) ? String(search.l) : "";
	if (method !== "coins" && method !== "yarrow" && method !== "numbers" && method !== "browse" || !/^[6-9]{6}$/.test(linesRaw)) return null;
	return {
		method,
		lines: linesRaw.split("").map((n) => Number(n)),
		question: typeof search.q === "string" ? search.q : "",
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function toCastResult(cast) {
	return buildCast(cast.method, cast.lines);
}
//#endregion
export { parseCastSearch as a, toCastSearch as c, loadCast as i, tossThreeCoins as l, castFromNumbers as n, persistCast as o, castYarrowLine as r, toCastResult as s, castFromClock as t };
