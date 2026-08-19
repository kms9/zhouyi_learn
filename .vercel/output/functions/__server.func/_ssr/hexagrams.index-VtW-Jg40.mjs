import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as HEXAGRAMS } from "./hexagrams-JvyvPIrB.mjs";
import { t as Input } from "./input-CnGOpVYT.mjs";
import { t as AtlasTile } from "./card-panel-DjoeYaol.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hexagrams.index-VtW-Jg40.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AtlasPage() {
	const [q, setQ] = (0, import_react.useState)("");
	const cards = (0, import_react.useMemo)(() => {
		const key = q.trim();
		if (!key) return HEXAGRAMS;
		return HEXAGRAMS.filter((card) => `${card.id}${card.name}${card.theme}${card.verb}${card.situation}${card.signals}`.includes(key));
	}, [q]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.3em] text-primary",
				children: "图册"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl font-semibold",
				children: "六十四卦学习卡"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-sm leading-6 text-fg-muted",
				children: "每张卡只主问一个学习问题。点进去看诊断、动作、不能推出，以及和邻卦的区别。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				className: "mt-6 max-w-md",
				value: q,
				placeholder: "搜索卦名、主题或信号",
				onChange: (e) => setQ(e.target.value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8",
				children: cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtlasTile, { card }, card.id))
			}),
			cards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-sm text-fg-muted",
				children: "没有匹配的卦卡。"
			}) : null
		]
	});
}
//#endregion
export { AtlasPage as component };
