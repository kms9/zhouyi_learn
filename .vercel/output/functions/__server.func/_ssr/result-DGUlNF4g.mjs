import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Ct7Mo6pC.mjs";
import { r as getHexagram } from "./hexagrams-JvyvPIrB.mjs";
import { hn as object, mn as number, vn as string } from "../_libs/@better-auth/core+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useCurrentUserState, r as Route$3 } from "./router-DviX5n9u.mjs";
import { n as describeLine } from "./hexagram-glyph-cezAm5BB.mjs";
import { t as Button } from "./button-BTb9Dz4j.mjs";
import { n as Textarea } from "./input-CnGOpVYT.mjs";
import { a as parseCastSearch, i as loadCast, o as persistCast, s as toCastResult } from "./session-cast-DCYeBV_i.mjs";
import { n as CardPanel, r as ChangingLines } from "./card-panel-DjoeYaol.mjs";
import { a as verdictLabel, i as saveReading, t as createSsrRpc } from "./readings-BSD7drCK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/result-DGUlNF4g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var inputSchema = object({
	question: string().trim().min(2).max(400),
	hexagramId: number().int().min(1).max(64),
	relatingId: number().int().min(1).max(64).nullable(),
	changingNote: string().max(400)
});
var applyCardToQuestion = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => inputSchema.parse(input)).handler(createSsrRpc("367ff0700e860ab5af04de63b61a47a5ad120b765e619e190fb208939ee29c01"));
function interpretCast(changingCount, primaryId, relatingId) {
	if (changingCount === 0) return {
		focus: "primary-only",
		title: "六爻皆静",
		summary: "没有变爻。先把本卦整张卡当成当前学习局面的假设，不要另外发明一个“未来卦”。是否成立，要回到记录、行为和产出里验证。",
		primaryWeight: "main",
		relatingWeight: "hidden"
	};
	if (changingCount === 1) return {
		focus: "primary-one-line",
		title: "一爻动",
		summary: "本卦仍是主假设。那一个变爻标出局面里正在松动的位置：先看这个爻位在问什么，再把之卦当作若该处翻转后可能滑向的情境。",
		primaryWeight: "main",
		relatingWeight: "support"
	};
	if (changingCount === 2) return {
		focus: "primary-two-lines",
		title: "二爻动",
		summary: "本卦为主。两个变爻里，位置更高的那一爻是主松动点，较低的一爻是辅线。之卦提示这两处同时翻转后的去向。",
		primaryWeight: "main",
		relatingWeight: "support"
	};
	if (changingCount === 3) return {
		focus: "both-equal",
		title: "三爻动",
		summary: "本卦与之卦要并读：本卦是当前局面，之卦是正在形成的局面。仍以本卦的诊断为先，再用之卦检查自己是不是已经滑向下一张卡。",
		primaryWeight: "equal",
		relatingWeight: "equal"
	};
	if (changingCount === 4) return {
		focus: "relating-two-stable",
		title: "四爻动",
		summary: "变化已经过半，阅读重心转到之卦。本卦里两个不变的爻位，是你仍守得住的锚点；先问这两个位置还稳不稳，再读之卦的整张卡。",
		primaryWeight: "support",
		relatingWeight: "main"
	};
	if (changingCount === 5) return {
		focus: "relating-one-stable",
		title: "五爻动",
		summary: "几乎整卦都在变。之卦是主假设；本卦唯一不变的爻位，是你还没放弃的那一点。先确认这一点是否仍值得守，再看之卦。",
		primaryWeight: "support",
		relatingWeight: "main"
	};
	if (primaryId === 1 && relatingId === 2) return {
		focus: "all-change",
		title: "乾之坤 · 用九",
		summary: "六爻皆变。行动势能整体翻转为承载。不要争当唯一主导，让已经发动的系统自己运行，并检查自己是否过亢。",
		primaryWeight: "support",
		relatingWeight: "main"
	};
	if (primaryId === 2 && relatingId === 1) return {
		focus: "all-change",
		title: "坤之乾 · 用六",
		summary: "六爻皆变。承接整体翻转为发动。长久守正的阶段结束了，局面要求你从承载转为行动，但仍要保持可验证的边界。",
		primaryWeight: "support",
		relatingWeight: "main"
	};
	return {
		focus: "all-change",
		title: "六爻皆变",
		summary: "本卦的每一个位置都在翻转。阅读重心在之卦：把之卦整张卡当作局面改写后的新假设，本卦只用来对照“刚才还站在哪里”。",
		primaryWeight: "support",
		relatingWeight: "main"
	};
}
var POS_LABEL = [
	"初",
	"二",
	"三",
	"四",
	"五",
	"上"
];
function ResultPage() {
	const search = Route$3.useSearch();
	const fromSearch = parseCastSearch(search);
	const [fromSession, setFromSession] = (0, import_react.useState)(null);
	const [sessionChecked, setSessionChecked] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (fromSearch) {
			persistCast(fromSearch);
			setSessionChecked(true);
			return;
		}
		setFromSession(loadCast());
		setSessionChecked(true);
	}, [fromSearch]);
	const stored = fromSearch ?? fromSession;
	if (!fromSearch && !sessionChecked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-3xl px-4 py-16 text-fg-muted",
		children: "正在展开卦象…"
	});
	if (!stored) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-md px-4 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-2xl",
				children: "还没有卦象"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-fg-muted",
				children: "先起一卦，或从六十四卦里选一张卡。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "回去起卦"
				})
			})
		]
	});
	const result = toCastResult(stored);
	const primary = getHexagram(result.primaryId);
	const relating = result.relatingId ? getHexagram(result.relatingId) : null;
	const reading = interpretCast(result.changingPositions.length, result.primaryId, result.relatingId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.3em] text-primary",
				children: "解卦"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-2 font-display text-3xl font-semibold",
				children: [
					primary.symbol,
					" ",
					primary.name,
					relating ? ` 之 ${relating.symbol} ${relating.name}` : ""
				]
			}),
			stored.question ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-6 text-fg-muted",
				children: ["问题：", stored.question]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-fg-muted",
				children: [
					stored.method === "coins" ? "三钱法" : stored.method === "yarrow" ? "大衍筮法" : stored.method === "numbers" ? "数字起卦" : "选卦",
					"· ",
					result.changingPositions.length === 0 ? "六爻皆静" : `${result.changingPositions.length} 爻动`,
					result.changingPositions.length > 0 ? ` · ${result.changingPositions.map((p) => `${POS_LABEL[p - 1]}爻`).join("、")}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-[var(--radius-xl)] border border-border bg-bg-ink px-5 py-5 text-paper",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.25em] text-paper/60",
					children: reading.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-7",
					children: reading.summary
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangingLines, { lines: result.lines }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardPanel, {
						card: primary,
						weight: reading.primaryWeight,
						caption: reading.primaryWeight === "main" || reading.primaryWeight === "equal" ? "本卦 · 当前局面" : "本卦 · 对照"
					}),
					relating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardPanel, {
						card: relating,
						weight: reading.relatingWeight === "hidden" ? "support" : reading.relatingWeight,
						caption: reading.relatingWeight === "main" ? "之卦 · 主假设" : "之卦 · 可能去向"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReflectionBlock, {
				question: stored.question,
				primaryId: primary.id,
				relatingId: relating?.id ?? null,
				method: stored.method,
				lines: result.lines,
				changingNote: `${reading.title}。${result.lines.map((v, i) => `${POS_LABEL[i]}${describeLine(v)}`).join("，")}`
			})
		]
	});
}
function ReflectionBlock({ question, primaryId, relatingId, method, lines, changingNote }) {
	const card = getHexagram(primaryId);
	const { user, isPending } = useCurrentUserState();
	const [authReady, setAuthReady] = (0, import_react.useState)(false);
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [notes, setNotes] = (0, import_react.useState)("");
	const [verdict, setVerdict] = (0, import_react.useState)("unverified");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [aiText, setAiText] = (0, import_react.useState)("");
	const [aiBusy, setAiBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setAuthReady(true);
	}, []);
	async function save() {
		if (!user) return;
		setSaving(true);
		try {
			await saveReading({ data: {
				question,
				method,
				lines,
				primaryId,
				relatingId,
				notes,
				verdict,
				reflections: answers
			} });
			toast.success("已写入记录");
		} catch {
			toast.error("保存失败，请先登录后再试");
		} finally {
			setSaving(false);
		}
	}
	async function apply() {
		if (!user || !question.trim()) {
			toast.error("登录后，并填写学习问题，才能做一次对照。");
			return;
		}
		setAiBusy(true);
		try {
			const res = await applyCardToQuestion({ data: {
				question,
				hexagramId: primaryId,
				relatingId,
				changingNote
			} });
			if (res.ok) setAiText(res.text);
			else toast.error(res.error);
		} catch {
			toast.error("对照没有完成");
		} finally {
			setAiBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-10 rounded-[var(--radius-xl)] border border-border bg-paper p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl",
				children: "用五个问题验证这张卡"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-6 text-fg-muted",
				children: "卡片负责换观察角度。是否成立，要你用当前学习现场回答。"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 space-y-5",
				children: card.reflections.map((prompt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-medium",
						children: [
							i + 1,
							". ",
							prompt
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						className: "mt-2 min-h-20",
						value: answers[prompt] ?? "",
						onChange: (e) => setAnswers((prev) => ({
							...prev,
							[prompt]: e.target.value
						}))
					})]
				}, prompt))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-medium",
					children: "这个假设现在看起来如何？"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						"unverified",
						"holds",
						"partial",
						"no"
					].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setVerdict(value),
						className: `rounded-full border px-3 py-1.5 text-xs ${verdict === value ? "border-primary bg-primary text-primary-fg" : "border-border text-fg-muted"}`,
						children: verdictLabel(value)
					}, value))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-5 block text-sm",
				children: ["现场笔记", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					className: "mt-2",
					value: notes,
					onChange: (e) => setNotes(e.target.value)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-3",
				children: [isPending || !authReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 w-28 animate-pulse rounded-[var(--radius-sm)] bg-muted" }) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: () => void save(),
					disabled: saving,
					children: saving ? "保存中" : "保存到记录"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						children: "登录后保存"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "secondary",
					onClick: () => void apply(),
					disabled: aiBusy || !user,
					children: aiBusy ? "对照中" : "把这张卡套到问题上"
				})]
			}),
			aiText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 whitespace-pre-wrap rounded-[var(--radius-md)] bg-muted px-4 py-3 text-sm leading-7",
				children: aiText
			}) : null
		]
	});
}
//#endregion
export { ResultPage as component };
