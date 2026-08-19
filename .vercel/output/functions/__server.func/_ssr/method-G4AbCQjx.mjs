import { S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/method-G4AbCQjx.js
var import_jsx_runtime = require_jsx_runtime();
function MethodPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.3em] text-primary",
				children: "方法"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl font-semibold",
				children: "怎样起卦，怎样读卦"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm leading-7 text-fg-muted",
				children: "计算层尽量还原传统筮法；解释层只用情境反思卡。卦是假设生成器，不是裁决器。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "三钱法"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-7",
						children: "三枚钱同时投一次得一爻，共六次，从下往上记录。字/乾面为阳，记 3；背为阴，记 2。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-1 text-sm leading-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "三阳 = 9 老阳，变阴，概率 1/8" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "两阳一阴 = 8 少阴，静，概率 3/8" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "一阳两阴 = 7 少阳，静，概率 3/8" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "三阴 = 6 老阴，变阳，概率 1/8" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "大衍筮法"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-7",
						children: "《系辞》所记本源算法。五十策，去一不用，四十九策经「分二、挂一、揲四、归奇」三变成一爻。站点按这一过程模拟，而不是用铜钱的对称概率代替。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-1 text-sm leading-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "老阴 6：1/16" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "少阳 7：5/16" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "少阴 8：7/16" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "老阳 9：3/16" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-7 text-fg-muted",
						children: "所以大衍里老阳比老阴更常出现。这不是界面装饰，是蓍法本身的不对称。"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "数字起卦"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-7",
					children: "梅花易数的常用简化：上卦 = 第一数 ÷ 8 余数，下卦 = 第二数 ÷ 8 余数，动爻 = 两数之和 ÷ 6 余数。余 0 分别记作坤（8）和上爻（6）。八卦序数为乾1、兑2、离3、震4、巽5、坎6、艮7、坤8。时间起卦则用月+日、月+日+时。"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "变爻怎么读"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-7",
						children: "沿用朱熹《易学启蒙》的重心转移，但没有爻辞，所以用「本卦卡 / 爻位 / 之卦卡」代替吉凶断语。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-3 list-decimal space-y-2 pl-5 text-sm leading-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "六爻静：只读本卦整张卡。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "一爻动：本卦为主，该爻位是松动点，之卦是去向。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "二爻动：本卦为主，上变爻为主线，下变爻为辅。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "三爻动：本卦与之卦并读，本卦仍稍重。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "四爻动：之卦为主，本卦两个静爻是仍可守的锚。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "五爻动：之卦为主，本卦唯一静爻是还没放弃的一点。" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "六爻全变：乾之坤看用九，坤之乾看用六，其余看之卦整卡。" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 rounded-[var(--radius-lg)] border border-border bg-paper p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "使用边界"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-7",
					children: "卡片负责换一个观察角度。它不能推出吉凶、运势，也不能替代你对学习记录、行为、产出和现实反馈的验证。若两卦在同一触发场景给出相同诊断和相同第一动作，才算真正重复——这套 v3.1 卡已经按这个标准去重。"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "去起一卦"
				})
			})
		]
	});
}
//#endregion
export { MethodPage as component };
