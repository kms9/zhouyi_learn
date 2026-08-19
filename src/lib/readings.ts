import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import type { Verdict } from "@/lib/iching/types";

const methodSchema = z.enum(["coins", "yarrow", "numbers", "browse"]);
const verdictSchema = z.enum(["unverified", "holds", "partial", "no"]);

const saveSchema = z.object({
  question: z.string().max(400),
  method: methodSchema,
  lines: z.array(z.union([z.literal(6), z.literal(7), z.literal(8), z.literal(9)])).length(6),
  primaryId: z.number().int().min(1).max(64),
  relatingId: z.number().int().min(1).max(64).nullable(),
  notes: z.string().max(2000).optional(),
  verdict: verdictSchema.optional(),
  reflections: z.record(z.string(), z.string()).optional(),
});

export type ReadingRow = {
  id: string;
  question: string;
  method: string;
  linesCsv: string;
  primaryId: number;
  relatingId: number | null;
  notes: string;
  verdict: Verdict;
  reflectionsJson: string;
  createdAt: string;
};

export function verdictLabel(value: Verdict) {
  switch (value) {
    case "holds":
      return "成立";
    case "partial":
      return "部分成立";
    case "no":
      return "不成立";
    default:
      return "尚未验证";
  }
}

export const listReadings = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    return sql<ReadingRow>`
      select
        id,
        question,
        method,
        lines_csv as "linesCsv",
        primary_id as "primaryId",
        relating_id as "relatingId",
        notes,
        verdict,
        reflections_json as "reflectionsJson",
        created_at as "createdAt"
      from readings
      where user_id = ${context.userId}
      order by created_at desc
      limit 50
    `;
  });

export const getReading = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: string) => id)
  .handler(async ({ context, data: id }) => {
    const sql = await getSql();
    const rows = await sql<ReadingRow>`
      select
        id,
        question,
        method,
        lines_csv as "linesCsv",
        primary_id as "primaryId",
        relating_id as "relatingId",
        notes,
        verdict,
        reflections_json as "reflectionsJson",
        created_at as "createdAt"
      from readings
      where id = ${id} and user_id = ${context.userId}
      limit 1
    `;
    return rows[0] ?? null;
  });

export const saveReading = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) => saveSchema.parse(input))
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const id = crypto.randomUUID();
    await sql`
      insert into readings (
        id, user_id, question, method, lines_csv, primary_id, relating_id, notes, verdict, reflections_json
      ) values (
        ${id},
        ${context.userId},
        ${data.question},
        ${data.method},
        ${data.lines.join("")},
        ${data.primaryId},
        ${data.relatingId},
        ${data.notes ?? ""},
        ${data.verdict ?? "unverified"},
        ${JSON.stringify(data.reflections ?? {})}
      )
    `;
    return { id };
  });

export const updateReading = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: unknown) =>
    z
      .object({
        id: z.string().min(1),
        notes: z.string().max(2000).optional(),
        verdict: verdictSchema.optional(),
        reflections: z.record(z.string(), z.string()).optional(),
      })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const existing = await sql<{ id: string; notes: string; verdict: string; reflectionsJson: string }>`
      select id, notes, verdict, reflections_json as "reflectionsJson"
      from readings
      where id = ${data.id} and user_id = ${context.userId}
      limit 1
    `;
    const row = existing[0];
    if (!row) return { ok: false as const };
    await sql`
      update readings
      set
        notes = ${data.notes ?? row.notes},
        verdict = ${data.verdict ?? row.verdict},
        reflections_json = ${JSON.stringify(data.reflections ?? JSON.parse(row.reflectionsJson || "{}"))}
      where id = ${data.id} and user_id = ${context.userId}
    `;
    return { ok: true as const };
  });

export const deleteReading = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: string) => id)
  .handler(async ({ context, data: id }) => {
    const sql = await getSql();
    await sql`delete from readings where id = ${id} and user_id = ${context.userId}`;
    return { ok: true as const };
  });
