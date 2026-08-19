import { S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn } from "./client-sGid3STf.mjs";
import { t as GROK_PROVIDERS } from "./server-BLvJIk4g.mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-EEFmb0zA.js
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto grid min-h-[70vh] max-w-sm place-content-center px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-[0.3em] text-primary",
				children: "观象"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-3xl font-semibold",
				children: "登录后保存对照记录"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-6 text-fg-muted",
				children: "起卦和解卦无需登录。登录后可以把每次假设、反思和验证结果留在本机记录里。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 space-y-3",
				children: GROK_PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "secondary",
					className: "w-full",
					onClick: () => signIn(p.providerId, { callbackURL: "/journal" }),
					children: [
						"使用 ",
						p.label === "X" ? "X" : "Google",
						" 继续"
					]
				}, p.providerId))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 text-center text-sm text-fg-muted hover:text-fg",
				children: "先去起一卦"
			})
		]
	});
}
//#endregion
export { Login as component };
