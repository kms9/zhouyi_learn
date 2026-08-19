import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getHexagram } from "@/data/hexagrams";

const inputSchema = z.object({
  question: z.string().trim().min(2).max(400),
  hexagramId: z.number().int().min(1).max(64),
  relatingId: z.number().int().min(1).max(64).nullable(),
  changingNote: z.string().max(400),
});

export const applyCardToQuestion = createServerFn({ method: "POST" })
  .validator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return { ok: false as const, error: "此刻无法调用对照助手，请直接用卡片上的反思问题。" };
    }

    const card = getHexagram(data.hexagramId);
    const relating = data.relatingId ? getHexagram(data.relatingId) : null;

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 700,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "你是学习情境对照助手，不是算命先生。只用用户提供的卡片字段，把卦象当成可验证的假设。禁止吉凶、运势、命运判断。禁止发明爻辞或原典句子。输出简体中文，分三段：假设对照、优先动作、不能推出。每段不超过4句。",
          },
          {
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
              relating
                ? `之卦 ${relating.id} ${relating.symbol} ${relating.name}｜${relating.theme}；诊断：${relating.diagnosis}；动作：${relating.action}`
                : "无之卦",
            ].join("\n"),
          },
        ],
      }),
    });

    if (!res.ok) {
      return { ok: false as const, error: "对照助手暂时不可用。" };
    }
    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "对照助手没有返回内容。" };
    return { ok: true as const, text };
  });
