//#region node_modules/.nitro/vite/services/ssr/assets/king-wen-D3hfSCEj.js
/** Bottom-to-top, 1 = yang, 0 = yin. King Wen sequence. */
var KING_WEN_BINARY = [
	"",
	"111111",
	"000000",
	"100010",
	"010001",
	"111010",
	"010111",
	"010000",
	"000010",
	"111011",
	"110111",
	"111000",
	"000111",
	"101111",
	"111101",
	"001000",
	"000100",
	"100110",
	"011001",
	"110000",
	"000011",
	"100101",
	"101001",
	"000001",
	"100000",
	"100111",
	"111001",
	"100001",
	"011110",
	"010010",
	"101101",
	"001110",
	"011100",
	"001111",
	"111100",
	"000101",
	"101000",
	"101011",
	"110101",
	"001010",
	"010100",
	"110001",
	"100011",
	"111110",
	"011111",
	"000110",
	"011000",
	"010110",
	"011010",
	"101110",
	"011101",
	"100100",
	"001001",
	"001011",
	"110100",
	"101100",
	"001101",
	"011011",
	"110110",
	"010011",
	"110010",
	"110011",
	"001100",
	"101010",
	"010101"
];
var BINARY_TO_ID = /* @__PURE__ */ new Map();
KING_WEN_BINARY.forEach((bin, id) => {
	if (bin) BINARY_TO_ID.set(bin, id);
});
var TRIGRAMS = [
	{
		id: 1,
		name: "乾",
		nature: "天",
		binary: "111"
	},
	{
		id: 2,
		name: "兑",
		nature: "泽",
		binary: "110"
	},
	{
		id: 3,
		name: "离",
		nature: "火",
		binary: "101"
	},
	{
		id: 4,
		name: "震",
		nature: "雷",
		binary: "100"
	},
	{
		id: 5,
		name: "巽",
		nature: "风",
		binary: "011"
	},
	{
		id: 6,
		name: "坎",
		nature: "水",
		binary: "010"
	},
	{
		id: 7,
		name: "艮",
		nature: "山",
		binary: "001"
	},
	{
		id: 8,
		name: "坤",
		nature: "地",
		binary: "000"
	}
];
function idFromBinary(binary) {
	const id = BINARY_TO_ID.get(binary);
	if (!id) throw new Error(`Unknown hexagram binary ${binary}`);
	return id;
}
function binaryFromId(id) {
	const bin = KING_WEN_BINARY[id];
	if (!bin) throw new Error(`Unknown hexagram id ${id}`);
	return bin;
}
function trigramFromBinary(binary) {
	const found = TRIGRAMS.find((t) => t.binary === binary);
	if (!found) throw new Error(`Unknown trigram ${binary}`);
	return found;
}
function splitTrigrams(binary) {
	return {
		lower: trigramFromBinary(binary.slice(0, 3)),
		upper: trigramFromBinary(binary.slice(3, 6))
	};
}
function trigramFromNumber(n) {
	const id = (n - 1) % 8 + 1;
	const found = TRIGRAMS.find((t) => t.id === id);
	if (!found) throw new Error(`Unknown trigram number ${n}`);
	return found;
}
//#endregion
export { trigramFromNumber as i, idFromBinary as n, splitTrigrams as r, binaryFromId as t };
