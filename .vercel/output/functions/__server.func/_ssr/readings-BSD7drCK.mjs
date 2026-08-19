import { i as createServerFn, o as getServerFnById, t as TSS_SERVER_FUNCTION } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Ct7Mo6pC.mjs";
import { _n as record, fn as literal, hn as object, ln as array, mn as number, sn as _enum, vn as string, yn as union } from "../_libs/@better-auth/core+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/readings-BSD7drCK.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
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
function verdictLabel(value) {
	switch (value) {
		case "holds": return "成立";
		case "partial": return "部分成立";
		case "no": return "不成立";
		default: return "尚未验证";
	}
}
var listReadings = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("79812f95bda173ed6f5666197eef0a611317e2b2977e86fed4e067b93cb5e856"));
createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => id).handler(createSsrRpc("56d26b9c6e07574f1558f3b6e11fd3be550114746d2ffdd3b84367e62c307c9b"));
var saveReading = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => saveSchema.parse(input)).handler(createSsrRpc("62e4fb97604ec05f430b1ef2d016f381f283b571fe784da0751a60e5b583e6a3"));
createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => object({
	id: string().min(1),
	notes: string().max(2e3).optional(),
	verdict: verdictSchema.optional(),
	reflections: record(string(), string()).optional()
}).parse(input)).handler(createSsrRpc("d020c73483a9cdf51a4ea7dfd2f13b106cca59e47909114cc46bf1c0b70fc0b5"));
var deleteReading = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => id).handler(createSsrRpc("7152be7bd7ecc2bcb505a2979fa7950979b5af8aa1a6957d818c25bfb82cff15"));
//#endregion
export { verdictLabel as a, saveReading as i, deleteReading as n, listReadings as r, createSsrRpc as t };
