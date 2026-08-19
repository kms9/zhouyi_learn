import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, v as Link, y as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as getHexagram } from "./hexagrams-JvyvPIrB.mjs";
import { a as useCurrentUserState } from "./router-DviX5n9u.mjs";
import { t as HexagramGlyph } from "./hexagram-glyph-cezAm5BB.mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
import { c as toCastSearch } from "./session-cast-DCYeBV_i.mjs";
import { a as verdictLabel, n as deleteReading, r as listReadings } from "./readings-BSD7drCK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/journal-CLY1e6bx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* Auth is ON by default (including the sandbox live preview, which does real
* sign-in). Visitors are signed out until they authenticate. The shared dev
* user only appears when auth is explicitly disabled (`VITE_AUTH_ENABLED=false`).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
function JournalPage() {
	const { user, isPending } = useCurrentUserState();
	const [rows, setRows] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!user) return;
		listReadings().then(setRows).catch(() => setRows([]));
	}, [user]);
	if (!ready || isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-3xl px-4 py-16 text-fg-muted",
		children: "正在读取记录…"
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.3em] text-primary",
				children: "记录"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-3xl font-semibold",
				children: "假设对照本"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-6 text-fg-muted",
				children: "每次起卦后，把反思和验证结果留在这里。过几天再回来看：当时的假设成立了吗？"
			}),
			rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 h-32 animate-pulse rounded-[var(--radius-lg)] bg-muted" }) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 rounded-[var(--radius-lg)] border border-border bg-paper px-5 py-8 text-sm",
				children: ["还没有记录。", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "ml-3",
					size: "sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "起一卦"
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 space-y-4",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JournalItem, {
					row,
					onDelete: async () => {
						await deleteReading({ data: row.id });
						setRows((prev) => prev?.filter((item) => item.id !== row.id) ?? []);
					}
				}, row.id))
			})
		]
	});
}
function JournalItem({ row, onDelete }) {
	const primary = getHexagram(row.primaryId);
	const relating = row.relatingId ? getHexagram(row.relatingId) : null;
	const lines = row.linesCsv.split("").map((n) => Number(n));
	const search = toCastSearch({
		method: row.method,
		question: row.question,
		lines,
		createdAt: row.createdAt
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-[var(--radius-lg)] border border-border bg-paper p-4 sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-fg-subtle",
					children: new Date(row.createdAt).toLocaleString("zh-CN")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-1 font-display text-xl",
					children: [
						primary.symbol,
						" ",
						primary.name,
						relating ? ` 之 ${relating.name}` : ""
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-fg-muted",
					children: row.question || "未写问题"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-primary",
					children: verdictLabel(row.verdict)
				}),
				row.notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: row.notes
				}) : null
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HexagramGlyph, {
				lines,
				size: "sm"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "secondary",
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/result",
					search,
					children: "重看"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "ghost",
				onClick: () => void onDelete(),
				children: "删除"
			})]
		})]
	});
}
//#endregion
export { JournalPage as component };
