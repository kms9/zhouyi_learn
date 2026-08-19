import { i as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { t as authMiddleware } from "./middleware-Ct7Mo6pC.mjs";
import { r as getHexagram } from "./hexagrams-JvyvPIrB.mjs";
import { hn as object, mn as number, vn as string } from "../_libs/@better-auth/core+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-card-Cre069eW.js
var inputSchema = object({
	question: string().trim().min(2).max(400),
	hexagramId: number().int().min(1).max(64),
	relatingId: number().int().min(1).max(64).nullable(),
	changingNote: string().max(400)
});
var applyCardToQuestion_createServerFn_handler = createServerRpc({
	id: "367ff0700e860ab5af04de63b61a47a5ad120b765e619e190fb208939ee29c01",
	name: "applyCardToQuestion",
	filename: "src/lib/apply-card.ts"
}, (opts) => applyCardToQuestion.__executeServer(opts));
var applyCardToQuestion = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => inputSchema.parse(input)).handler(applyCardToQuestion_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "此刻无法调用对照助手，请直接用卡片上的反思问题。"
	};
	const card = getHexagram(data.hexagramId);
	const relating = data.relatingId ? getHexagram(data.relatingId) : null;
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 700,
			temperature: .4,
			messages: [{
				role: "system",
				content: "你是学习情境对照助手，不是算命先生。只用用户提供的卡片字段，把卦象当成可验证的假设。禁止吉凶、运势、命运判断。禁止发明爻辞或原典句子。输出简体中文，分三段：假设对照、优先动作、不能推出。每段不超过4句。"
			}, {
				role: "user",
				content: [
					`学习问题：${data.question}`,
					`变爻说明：${data.changingNote}`,
					`本卦 ${card.id} ${card.symbol} ${card.name}｜${card.theme}`,
					`局面：${card.situation}`,
					`独特诊断：${card.diagnosis}`,
					`识别信号：${card.signals}`,
					`优先动作：${card.action}`,
					`风险：${card.risk}`,
					`不能推出：${card.cannotInfer}`,
					relating ? `之卦 ${relating.id} ${relating.symbol} ${relating.name}｜${relating.theme}；诊断：${relating.diagnosis}；动作：${relating.action}` : "无之卦"
				].join("\n")
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: "对照助手暂时不可用。"
	};
	const text = (await res.json()).choices?.[0]?.message?.content?.trim() ?? "";
	if (!text) return {
		ok: false,
		error: "对照助手没有返回内容。"
	};
	return {
		ok: true,
		text
	};
});
//#endregion
export { applyCardToQuestion_createServerFn_handler };
