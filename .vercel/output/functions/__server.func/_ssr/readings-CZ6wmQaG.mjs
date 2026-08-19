import { i as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { t as authMiddleware } from "./middleware-Ct7Mo6pC.mjs";
import { _n as record, fn as literal, hn as object, ln as array, mn as number, sn as _enum, vn as string, yn as union } from "../_libs/@better-auth/core+[...].mjs";
import { r as getSql } from "./db-XJNJ9QpG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/readings-CZ6wmQaG.js
var methodSchema = _enum([
	"coins",
	"yarrow",
	"numbers",
	"browse"
]);
var verdictSchema = _enum([
	"unverified",
	"holds",
	"partial",
	"no"
]);
var saveSchema = object({
	question: string().max(400),
	method: methodSchema,
	lines: array(union([
		literal(6),
		literal(7),
		literal(8),
		literal(9)
	])).length(6),
	primaryId: number().int().min(1).max(64),
	relatingId: number().int().min(1).max(64).nullable(),
	notes: string().max(2e3).optional(),
	verdict: verdictSchema.optional(),
	reflections: record(string(), string()).optional()
});
var listReadings_createServerFn_handler = createServerRpc({
	id: "79812f95bda173ed6f5666197eef0a611317e2b2977e86fed4e067b93cb5e856",
	name: "listReadings",
	filename: "src/lib/readings.ts"
}, (opts) => listReadings.__executeServer(opts));
var listReadings = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listReadings_createServerFn_handler, async ({ context }) => {
	return (await getSql())`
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
var getReading_createServerFn_handler = createServerRpc({
	id: "56d26b9c6e07574f1558f3b6e11fd3be550114746d2ffdd3b84367e62c307c9b",
	name: "getReading",
	filename: "src/lib/readings.ts"
}, (opts) => getReading.__executeServer(opts));
var getReading = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => id).handler(getReading_createServerFn_handler, async ({ context, data: id }) => {
	return (await (await getSql())`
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
    `)[0] ?? null;
});
var saveReading_createServerFn_handler = createServerRpc({
	id: "62e4fb97604ec05f430b1ef2d016f381f283b571fe784da0751a60e5b583e6a3",
	name: "saveReading",
	filename: "src/lib/readings.ts"
}, (opts) => saveReading.__executeServer(opts));
var saveReading = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => saveSchema.parse(input)).handler(saveReading_createServerFn_handler, async ({ context, data }) => {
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
var updateReading_createServerFn_handler = createServerRpc({
	id: "d020c73483a9cdf51a4ea7dfd2f13b106cca59e47909114cc46bf1c0b70fc0b5",
	name: "updateReading",
	filename: "src/lib/readings.ts"
}, (opts) => updateReading.__executeServer(opts));
var updateReading = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => object({
	id: string().min(1),
	notes: string().max(2e3).optional(),
	verdict: verdictSchema.optional(),
	reflections: record(string(), string()).optional()
}).parse(input)).handler(updateReading_createServerFn_handler, async ({ context, data }) => {
	const sql = await getSql();
	const row = (await sql`
      select id, notes, verdict, reflections_json as "reflectionsJson"
      from readings
      where id = ${data.id} and user_id = ${context.userId}
      limit 1
    `)[0];
	if (!row) return { ok: false };
	await sql`
      update readings
      set
        notes = ${data.notes ?? row.notes},
        verdict = ${data.verdict ?? row.verdict},
        reflections_json = ${JSON.stringify(data.reflections ?? JSON.parse(row.reflectionsJson || "{}"))}
      where id = ${data.id} and user_id = ${context.userId}
    `;
	return { ok: true };
});
var deleteReading_createServerFn_handler = createServerRpc({
	id: "7152be7bd7ecc2bcb505a2979fa7950979b5af8aa1a6957d818c25bfb82cff15",
	name: "deleteReading",
	filename: "src/lib/readings.ts"
}, (opts) => deleteReading.__executeServer(opts));
var deleteReading = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => id).handler(deleteReading_createServerFn_handler, async ({ context, data: id }) => {
	await (await getSql())`delete from readings where id = ${id} and user_id = ${context.userId}`;
	return { ok: true };
});
//#endregion
export { deleteReading_createServerFn_handler, getReading_createServerFn_handler, listReadings_createServerFn_handler, saveReading_createServerFn_handler, updateReading_createServerFn_handler };
