import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$7 } from "./router-DviX5n9u.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as describeLine, t as HexagramGlyph } from "./hexagram-glyph-cezAm5BB.mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
import { t as Input } from "./input-CnGOpVYT.mjs";
import { c as toCastSearch, l as tossThreeCoins, n as castFromNumbers, o as persistCast, r as castYarrowLine, t as castFromClock } from "./session-cast-DCYeBV_i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cast-DjhKtN-J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var POS_LABEL = [
	"",
	"初",
	"二",
	"三",
	"四",
	"五",
	"上"
];
function CastPage() {
	const { m, q } = Route$7.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.3em] text-primary",
				children: "起卦"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl font-semibold",
				children: m === "coins" ? "三钱法" : m === "yarrow" ? "大衍筮法" : "数字起卦"
			}),
			q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-6 text-fg-muted",
				children: ["问题：", q]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-6 text-fg-muted",
				children: "爻从下往上记录。少阳 7、少阴 8 安静；老阳 9、老阴 6 为变爻。"
			}),
			m === "coins" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinCast, { question: q }) : null,
			m === "yarrow" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YarrowCast, { question: q }) : null,
			m === "numbers" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberCast, { question: q }) : null
		]
	});
}
function finish(method, question, lines, navigate) {
	const cast = {
		method,
		question,
		lines,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	persistCast(cast);
	navigate({
		to: "/result",
		search: toCastSearch(cast)
	});
}
function CoinCast({ question }) {
	const navigate = useNavigate();
	const [lines, setLines] = (0, import_react.useState)([]);
	const [faces, setFaces] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	function toss() {
		if (lines.length >= 6 || busy) return;
		setBusy(true);
		const result = tossThreeCoins();
		setFaces(result.faces);
		window.setTimeout(() => {
			const next = [...lines, result.value];
			setLines(next);
			setBusy(false);
			if (next.length === 6) finish("coins", question, next, navigate);
		}, 420);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center gap-4",
				children: (faces ?? [
					"yang",
					"yin",
					"yang"
				]).map((face, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coin, {
					face,
					spinning: busy
				}, `${face}-${i}`))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-center text-sm text-fg-muted",
				children: "字面为阳 3，背面为阴 2。三钱合计 6 / 7 / 8 / 9。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineProgress, { lines }),
			lines.length < 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "mx-auto mt-8 flex",
				size: "lg",
				onClick: toss,
				disabled: busy,
				children: [
					"投第 ",
					lines.length + 1,
					" 爻"
				]
			}) : null
		]
	});
}
function YarrowCast({ question }) {
	const navigate = useNavigate();
	const [lines, setLines] = (0, import_react.useState)([]);
	const [last, setLast] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	function nextLine() {
		if (lines.length >= 6 || busy) return;
		setBusy(true);
		const result = castYarrowLine();
		setLast(result);
		window.setTimeout(() => {
			const next = [...lines, result.value];
			setLines(next);
			setBusy(false);
			if (next.length === 6) finish("yarrow", question, next, navigate);
		}, 380);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[var(--radius-lg)] border border-border bg-paper p-5 text-sm leading-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "取五十策，其一不用，以四十九策三变成爻。余策 5 或 4 记 3，9 或 8 记 2。" }), last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-fg-muted",
					children: [
						"本爻三变余策：",
						last.remainders.join("、"),
						"，剩 ",
						last.leftover,
						" 策 → ",
						describeLine(last.value)
					]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineProgress, { lines }),
			lines.length < 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "mx-auto mt-8 flex",
				size: "lg",
				onClick: nextLine,
				disabled: busy,
				children: [
					"演算第 ",
					lines.length + 1,
					" 爻"
				]
			}) : null
		]
	});
}
function NumberCast({ question }) {
	const navigate = useNavigate();
	const [a, setA] = (0, import_react.useState)("");
	const [b, setB] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	function parse(raw) {
		const n = Number(raw);
		return Number.isInteger(n) && n > 0 ? n : null;
	}
	function run(aa, bb) {
		finish("numbers", question, castFromNumbers(aa, bb), navigate);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-8 space-y-4",
		onSubmit: (e) => {
			e.preventDefault();
			const aa = parse(a);
			const bb = parse(b);
			if (!aa || !bb) {
				setError("请输入两个正整数。");
				return;
			}
			setError("");
			run(aa, bb);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-6 text-fg-muted",
				children: "上卦 = 第一个数 ÷ 8 的余数，下卦 = 第二个数 ÷ 8 的余数，动爻 = 两数之和 ÷ 6 的余数。余 0 记作 8 或 6。八卦序：乾1 兑2 离3 震4 巽5 坎6 艮7 坤8。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm",
					children: ["上卦用数", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "mt-2",
						inputMode: "numeric",
						value: a,
						onChange: (e) => setA(e.target.value)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm",
					children: ["下卦用数", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						className: "mt-2",
						inputMode: "numeric",
						value: b,
						onChange: (e) => setB(e.target.value)
					})]
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-primary",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "起卦"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: () => {
						const clock = castFromClock();
						setA(String(clock.a));
						setB(String(clock.b));
						finish("numbers", question, clock.lines, navigate);
					},
					children: "用此刻时间"
				})]
			})
		]
	});
}
function LineProgress({ lines }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 flex items-end justify-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexagramGlyph, {
			lines,
			size: "lg"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "space-y-1 text-sm",
			children: [
				6,
				5,
				4,
				3,
				2,
				1
			].map((pos) => {
				const value = lines[pos - 1];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: value ? "text-fg" : "text-fg-subtle",
					children: [POS_LABEL[pos], value ? ` · ${describeLine(value)}` : " · 待成"]
				}, pos);
			})
		})]
	});
}
function Coin({ face, spinning }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("grid size-16 place-items-center rounded-full border-2 border-fg font-display text-lg shadow-sm transition-transform duration-[var(--motion-fast)]", face === "yang" ? "bg-fg text-paper" : "bg-paper text-fg", spinning && "rotate-180"),
		children: face === "yang" ? "阳" : "阴"
	});
}
//#endregion
export { CastPage as component };
