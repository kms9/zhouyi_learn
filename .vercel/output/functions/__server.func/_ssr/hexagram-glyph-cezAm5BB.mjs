import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hexagram-glyph-cezAm5BB.js
var import_jsx_runtime = require_jsx_runtime();
var LINE_ROLES = {
	1: {
		label: "初爻",
		role: "起步位",
		hint: "局面刚开始：基础、动机、尚未显现的那一步。"
	},
	2: {
		label: "二爻",
		role: "内部位",
		hint: "自己的方法、内部条件和尚未对外的部分。"
	},
	3: {
		label: "三爻",
		role: "过渡位",
		hint: "从内向外的交界，最容易摇摆和用力过猛。"
	},
	4: {
		label: "四爻",
		role: "入公位",
		hint: "开始面对外部规则、他人和公开场合。"
	},
	5: {
		label: "五爻",
		role: "核心位",
		hint: "当前局面的主位，通常对应关键判断或关键责任。"
	},
	6: {
		label: "上爻",
		role: "收束位",
		hint: "结束、过度或需要收敛的一端。"
	}
};
function lineKind(value) {
	switch (value) {
		case 6: return "old-yin";
		case 7: return "young-yang";
		case 8: return "young-yin";
		case 9: return "old-yang";
	}
}
function linePolarity(value) {
	return value === 7 || value === 9 ? "yang" : "yin";
}
function isChanging(value) {
	return value === 6 || value === 9;
}
function flippedValue(value) {
	if (value === 6) return 7;
	if (value === 9) return 8;
	return value === 7 ? 7 : 8;
}
function describeLine(value) {
	switch (value) {
		case 6: return "老阴 · 变";
		case 7: return "少阳 · 静";
		case 8: return "少阴 · 静";
		case 9: return "老阳 · 变";
	}
}
function toLineRecord(position, value) {
	const meta = LINE_ROLES[position];
	return {
		position,
		value,
		kind: lineKind(value),
		polarity: linePolarity(value),
		changing: isChanging(value),
		label: meta.label,
		role: meta.role,
		hint: meta.hint
	};
}
function linesToBinary(lines) {
	return lines.map((v) => linePolarity(v) === "yang" ? "1" : "0").join("");
}
function relatingLines(lines) {
	return lines.map((v) => isChanging(v) ? flippedValue(v) : v);
}
var SIZES = {
	sm: {
		w: "w-16",
		gap: "gap-1",
		h: "h-1",
		mark: "size-1.5",
		yin: "gap-1"
	},
	md: {
		w: "w-24",
		gap: "gap-1.5",
		h: "h-1.5",
		mark: "size-2",
		yin: "gap-1.5"
	},
	lg: {
		w: "w-36",
		gap: "gap-2.5",
		h: "h-2.5",
		mark: "size-3",
		yin: "gap-2.5"
	}
};
function HexagramGlyph({ lines, size = "md", className }) {
	const s = SIZES[size];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col-reverse", s.w, s.gap, className),
		"aria-hidden": true,
		children: Array.from({ length: 6 }, (_, i) => {
			const value = lines[i];
			if (value === void 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("w-full rounded-sm bg-border", s.h) }, i);
			const yang = linePolarity(value) === "yang";
			const moving = isChanging(value);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex items-center justify-center",
				children: [yang ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("w-full rounded-sm bg-fg", s.h) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("flex w-full", s.yin),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("flex-1 rounded-sm bg-fg", s.h) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("flex-1 rounded-sm bg-fg", s.h) })]
				}), moving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("absolute rounded-full border border-primary bg-paper", s.mark, value === 6 && "rounded-none border-0 bg-transparent"),
					children: value === 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative block size-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 top-1/2 h-px bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-y-0 left-1/2 w-px bg-primary" })]
					}) : null
				}) : null]
			}, i);
		})
	});
}
//#endregion
export { relatingLines as a, linesToBinary as i, describeLine as n, toLineRecord as o, isChanging as r, HexagramGlyph as t };
