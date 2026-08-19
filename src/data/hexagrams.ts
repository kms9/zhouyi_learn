import { binaryFromId } from "@/lib/iching/king-wen";
import type { HexagramCard } from "@/lib/iching/types";
import { RAW_CARDS } from "./cards-raw";

export const HEXAGRAMS: HexagramCard[] = RAW_CARDS.map((card) => ({
  ...card,
  binary: binaryFromId(card.id),
}));

const BY_ID = new Map(HEXAGRAMS.map((card) => [card.id, card]));
const BY_NAME = new Map(HEXAGRAMS.map((card) => [card.name, card]));

export function getHexagram(id: number): HexagramCard {
  const card = BY_ID.get(id);
  if (!card) throw new Error(`Missing hexagram ${id}`);
  return card;
}

export function findHexagramByName(name: string): HexagramCard | undefined {
  return BY_NAME.get(name.trim());
}

export function parseConfusedNames(raw: string): string[] {
  return raw
    .split(/[、,，]/)
    .map((part) => part.trim())
    .filter(Boolean);
}
