import { S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as splitTrigrams } from "./king-wen-D3hfSCEj.mjs";
import { i as parseConfusedNames, n as findHexagramByName } from "./hexagrams-JvyvPIrB.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { a as relatingLines, o as toLineRecord, t as HexagramGlyph } from "./hexagram-glyph-cezAm5BB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/card-panel-DjoeYaol.js
var import_jsx_runtime = require_jsx_runtime();
function CardPanel({ card, weight, caption }) {
	const trigrams = splitTrigrams(card.binary);
	const lines = card.binary.split("").map((bit) => bit === "1" ? 7 : 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("rounded-[var(--radius-xl)] border border-border bg-paper p-5 sm:p-6", weight === "support" && "opacity-90"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					caption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.25em] text-primary",
						children: caption
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-xs text-fg-subtle",
						children: [
							"第 ",
							String(card.id).padStart(2, "0"),
							" 卦"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-1 font-display text-3xl font-semibold",
						children: [
							card.symbol,
							" ",
							card.name
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-fg-muted",
						children: card.theme
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexagramGlyph, {
					lines,
					size: "sm"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-fg-muted",
				children: [
					trigrams.lower.name,
					"下",
					trigrams.upper.name,
					"上 · 核心动词「",
					card.verb,
					"」· ",
					card.tension
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-5 space-y-4 text-sm leading-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "局面",
						children: card.situation
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "独特诊断",
						children: card.diagnosis
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "观察焦点",
						children: card.observe
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "识别信号",
						children: card.signals
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "优先动作",
						children: card.action
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "风险",
						children: card.risk
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "提醒",
						children: card.reminder
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "不能推出",
						children: card.cannotInfer
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "原典锚点",
						children: card.classical
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "情境演化",
						children: card.path
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Confused, { card })
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs tracking-[0.2em] text-fg-subtle",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1",
		children
	})] });
}
function Confused({ card }) {
	const names = parseConfusedNames(card.confusedWith);
	if (names.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 border-t border-border pt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.2em] text-fg-subtle",
				children: "易混淆卦"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: names.map((name) => {
					const other = findHexagramByName(name);
					return other ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/hexagrams/$id",
						params: { id: String(other.id) },
						className: "rounded-full border border-border px-3 py-1 text-xs hover:border-border-strong",
						children: [
							other.symbol,
							" ",
							other.name
						]
					}, name) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-fg-muted",
						children: name
					}, name);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-6 text-fg-muted",
				children: card.distinction
			})
		]
	});
}
function ChangingLines({ lines }) {
	const records = lines.map((value, i) => toLineRecord(i + 1, value));
	const relating = relatingLines(lines);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-xl)] border border-border bg-paper p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg",
				children: "六爻与爻位"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-start gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-xs text-fg-subtle",
					children: "本卦"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexagramGlyph, {
					lines,
					size: "md"
				})] }), records.some((r) => r.changing) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-xs text-fg-subtle",
					children: "之卦"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexagramGlyph, {
					lines: relating,
					size: "md"
				})] }) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-5 space-y-3",
				children: [...records].reverse().map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 text-sm leading-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("w-16 shrink-0 font-medium", line.changing && "text-primary"),
						children: line.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block",
						children: [
							line.role,
							" · ",
							line.changing ? "变" : "静",
							" · ",
							line.polarity === "yang" ? "阳" : "阴"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-fg-muted",
						children: line.hint
					})] })]
				}, line.position))
			})
		]
	});
}
function AtlasTile({ card }) {
	const lines = card.binary.split("").map((bit) => bit === "1" ? 7 : 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/hexagrams/$id",
		params: { id: String(card.id) },
		className: "flex flex-col items-center rounded-[var(--radius-lg)] border border-border bg-paper px-2 py-4 text-center transition-colors hover:border-border-strong hover:bg-bg-elevated",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexagramGlyph, {
				lines,
				size: "sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 font-display text-sm",
				children: [
					card.symbol,
					" ",
					card.name
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 line-clamp-2 text-xs leading-4 text-fg-muted",
				children: card.theme
			})
		]
	});
}
//#endregion
export { CardPanel as n, ChangingLines as r, AtlasTile as t };
