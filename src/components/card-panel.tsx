import { Link } from "@tanstack/react-router";
import { findHexagramByName, parseConfusedNames } from "@/data/hexagrams";
import { splitTrigrams } from "@/lib/iching/king-wen";
import { relatingLines, toLineRecord } from "@/lib/iching/lines";
import type { HexagramCard, LineValue } from "@/lib/iching/types";
import { HexagramGlyph } from "./hexagram-glyph";
import { cn } from "@/lib/utils";

export function CardPanel({
  card,
  weight,
  caption,
}: {
  card: HexagramCard;
  weight?: "main" | "equal" | "support";
  caption?: string;
}) {
  const trigrams = splitTrigrams(card.binary);
  const lines = card.binary.split("").map((bit) => (bit === "1" ? 7 : 8)) as LineValue[];
  return (
    <article className={cn("rounded-[var(--radius-xl)] border border-border bg-paper p-5 sm:p-6", weight === "support" && "opacity-90")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          {caption ? <p className="text-xs tracking-[0.25em] text-primary">{caption}</p> : null}
          <p className="mt-2 text-xs text-fg-subtle">第 {String(card.id).padStart(2, "0")} 卦</p>
          <h2 className="mt-1 font-display text-3xl font-semibold">
            {card.symbol} {card.name}
          </h2>
          <p className="mt-1 text-fg-muted">{card.theme}</p>
        </div>
        <HexagramGlyph lines={lines} size="sm" />
      </div>
      <p className="mt-4 text-sm text-fg-muted">
        {trigrams.lower.name}下{trigrams.upper.name}上 · 核心动词「{card.verb}」· {card.tension}
      </p>
      <dl className="mt-5 space-y-4 text-sm leading-6">
        <Field label="局面">{card.situation}</Field>
        <Field label="独特诊断">{card.diagnosis}</Field>
        <Field label="观察焦点">{card.observe}</Field>
        <Field label="识别信号">{card.signals}</Field>
        <Field label="优先动作">{card.action}</Field>
        <Field label="风险">{card.risk}</Field>
        <Field label="提醒">{card.reminder}</Field>
        <Field label="不能推出">{card.cannotInfer}</Field>
        <Field label="原典锚点">{card.classical}</Field>
        <Field label="情境演化">{card.path}</Field>
      </dl>
      <Confused card={card} />
    </article>
  );
}

function Field({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="text-xs tracking-[0.2em] text-fg-subtle">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

function Confused({ card }: { card: HexagramCard }) {
  const names = parseConfusedNames(card.confusedWith);
  if (names.length === 0) return null;
  return (
    <div className="mt-6 border-t border-border pt-4">
      <p className="text-xs tracking-[0.2em] text-fg-subtle">易混淆卦</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {names.map((name) => {
          const other = findHexagramByName(name);
          return other ? (
            <Link
              key={name}
              to="/hexagrams/$id"
              params={{ id: String(other.id) }}
              className="rounded-full border border-border px-3 py-1 text-xs hover:border-border-strong"
            >
              {other.symbol} {other.name}
            </Link>
          ) : (
            <span key={name} className="text-xs text-fg-muted">
              {name}
            </span>
          );
        })}
      </div>
      <p className="mt-3 text-sm leading-6 text-fg-muted">{card.distinction}</p>
    </div>
  );
}

export function ChangingLines({ lines }: { lines: LineValue[] }) {
  const records = lines.map((value, i) => toLineRecord((i + 1) as 1 | 2 | 3 | 4 | 5 | 6, value));
  const relating = relatingLines(lines);
  return (
    <div className="rounded-[var(--radius-xl)] border border-border bg-paper p-5 sm:p-6">
      <h3 className="font-display text-lg">六爻与爻位</h3>
      <div className="mt-4 flex items-start gap-6">
        <div>
          <p className="mb-2 text-xs text-fg-subtle">本卦</p>
          <HexagramGlyph lines={lines} size="md" />
        </div>
        {records.some((r) => r.changing) ? (
          <div>
            <p className="mb-2 text-xs text-fg-subtle">之卦</p>
            <HexagramGlyph lines={relating} size="md" />
          </div>
        ) : null}
      </div>
      <ul className="mt-5 space-y-3">
        {[...records].reverse().map((line) => (
          <li key={line.position} className="flex gap-3 text-sm leading-6">
            <span className={cn("w-16 shrink-0 font-medium", line.changing && "text-primary")}>
              {line.label}
            </span>
            <span>
              <span className="block">
                {line.role} · {line.changing ? "变" : "静"} · {line.polarity === "yang" ? "阳" : "阴"}
              </span>
              <span className="block text-fg-muted">{line.hint}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AtlasTile({ card }: { card: HexagramCard }) {
  const lines = card.binary.split("").map((bit) => (bit === "1" ? 7 : 8)) as LineValue[];
  return (
    <Link
      to="/hexagrams/$id"
      params={{ id: String(card.id) }}
      className="flex flex-col items-center rounded-[var(--radius-lg)] border border-border bg-paper px-2 py-4 text-center transition-colors hover:border-border-strong hover:bg-bg-elevated"
    >
      <HexagramGlyph lines={lines} size="sm" />
      <p className="mt-3 font-display text-sm">
        {card.symbol} {card.name}
      </p>
      <p className="mt-1 line-clamp-2 text-xs leading-4 text-fg-muted">{card.theme}</p>
    </Link>
  );
}
