import { S as require_jsx_runtime, b as useNavigate, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as getHexagram } from "./hexagrams-JvyvPIrB.mjs";
import { n as Route$1 } from "./router-DviX5n9u.mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
import { c as toCastSearch, o as persistCast } from "./session-cast-DCYeBV_i.mjs";
import { n as CardPanel } from "./card-panel-DjoeYaol.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hexagrams._id-xGiY7ZTq.js
var import_jsx_runtime = require_jsx_runtime();
function HexagramPage() {
	const { id } = Route$1.useParams();
	const navigate = useNavigate();
	const n = Number(id);
	if (!Number.isInteger(n) || n < 1 || n > 64) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-md px-4 py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-2xl",
			children: "没有这一卦"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/hexagrams",
				children: "回到图册"
			})
		})]
	});
	const card = getHexagram(n);
	function useAsHypothesis() {
		const lines = card.binary.split("").map((bit) => bit === "1" ? 7 : 8);
		const cast = {
			method: "browse",
			question: `直接对照：${card.name}｜${card.theme}`,
			lines,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		persistCast(cast);
		navigate({
			to: "/result",
			search: toCastSearch(cast)
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/hexagrams",
				className: "text-sm text-fg-muted hover:text-fg",
				children: "全部卦卡"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardPanel, {
					card,
					caption: "学习情境卡"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: useAsHypothesis,
					children: "用这一卦做假设"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "重新起卦"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg",
					children: "五个反思问题"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 list-decimal space-y-3 pl-5 text-sm leading-6",
					children: card.reflections.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
				})]
			})
		]
	});
}
//#endregion
export { HexagramPage as component };
