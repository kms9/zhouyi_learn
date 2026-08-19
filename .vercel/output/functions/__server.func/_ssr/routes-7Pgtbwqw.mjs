import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as useNavigate, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
import { n as Textarea } from "./input-CnGOpVYT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-7Pgtbwqw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var METHODS = [
	{
		id: "coins",
		name: "三钱法",
		note: "六次投掷，边做边看每一爻如何生成。"
	},
	{
		id: "yarrow",
		name: "大衍筮法",
		note: "按蓍草三变成爻，保留老阴更少、老阳更多的原概率。"
	},
	{
		id: "numbers",
		name: "数字起卦",
		note: "梅花易数：用数字或此刻时间求上卦、下卦和动爻。"
	},
	{
		id: "browse",
		name: "浏览选卦",
		note: "不占，直接打开六十四张学习卡。"
	}
];
function Home() {
	const navigate = useNavigate();
	const [question, setQuestion] = (0, import_react.useState)("");
	const [method, setMethod] = (0, import_react.useState)("coins");
	function start() {
		if (method === "browse") {
			navigate({ to: "/hexagrams" });
			return;
		}
		navigate({
			to: "/cast",
			search: {
				m: method,
				q: question.trim()
			}
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-border bg-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.35em] text-primary",
					children: "GUAN XIANG"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl",
					children: [
						"把学习困境",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"变成可验证的假设"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-xl text-base leading-7 text-fg-muted",
					children: "这不是算命。抽到一卦，只换一个观察角度。解释全部使用《周易64卦学习情境反思卡》v3.1：诊断、动作、风险和反思问题都来自你的主数据，而不是爻辞吉凶。"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-4 text-sm leading-6 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Principle, {
							title: "本卦",
							body: "当前学习局面的诊断假设。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Principle, {
							title: "变爻",
							body: "正在松动的位置，不是命运开关。"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Principle, {
							title: "之卦",
							body: "若这些位置翻转，局面可能滑向何处。"
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "rounded-[var(--radius-xl)] border border-border bg-bg p-5 sm:p-6",
				onSubmit: (e) => {
					e.preventDefault();
					start();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "question",
						className: "text-sm font-medium",
						children: "此刻你卡在学习的哪一步？"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "question",
						className: "mt-3",
						maxLength: 400,
						placeholder: "例如：我已经学了很多，却还是不敢把作品交出去。",
						value: question,
						onChange: (e) => setQuestion(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-fg-subtle",
						children: "问题会进入对照，不会被当成预言题。也可以留空，先起卦再看卡。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "mt-5 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm font-medium",
							children: "起卦方法"
						}), METHODS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border border-transparent px-3 py-3 hover:bg-muted has-[:checked]:border-border-strong has-[:checked]:bg-paper",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								name: "method",
								className: "mt-1 accent-primary",
								checked: method === item.id,
								onChange: () => setMethod(item.id)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs leading-5 text-fg-muted",
								children: item.note
							})] })]
						}, item.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "mt-6 w-full",
						size: "lg",
						children: method === "browse" ? "打开六十四卦" : "开始起卦"
					})
				]
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold",
				children: "阅读方式"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
						title: "朱熹变爻规则",
						body: "零到六爻，阅读重心从本卦移向之卦。没有爻辞时，用爻位教学替代吉凶判断。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
						title: "不能推出",
						body: "每张卡都写明这张假设推不出什么，避免把邻卦读成同一句话。"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, {
						title: "回到现场",
						body: "假设成不成立，要看学习记录、行为和产出。站点不会替你下结论。"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/method",
						children: "看计算方法"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/hexagrams",
						children: "浏览全部卦卡"
					})
				})]
			})
		]
	})] });
}
function Principle({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-md)] border border-border bg-bg px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-sm",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-fg-muted",
			children: body
		})]
	});
}
function Note({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-[var(--radius-lg)] border border-border bg-paper p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-lg",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-6 text-fg-muted",
			children: body
		})]
	});
}
//#endregion
export { Home as component };
