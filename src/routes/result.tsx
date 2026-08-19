import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CardPanel, ChangingLines } from "@/components/card-panel";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { applyCardToQuestion } from "@/lib/apply-card";
import { getHexagram } from "@/data/hexagrams";
import { interpretCast } from "@/lib/iching/interpret";
import { describeLine } from "@/lib/iching/lines";
import { saveLocalReading, verdictLabel } from "@/lib/local-readings";
import { loadCast, parseCastSearch, persistCast, toCastResult, type CastSearch } from "@/lib/session-cast";
import type { Verdict } from "@/lib/iching/types";

function asSearchString(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

export const Route = createFileRoute("/result")({
  validateSearch: (search: Record<string, unknown>): Partial<CastSearch> => ({
    m:
      search.m === "coins" ||
      search.m === "yarrow" ||
      search.m === "numbers" ||
      search.m === "browse"
        ? search.m
        : undefined,
    l: asSearchString(search.l),
    q: asSearchString(search.q),
  }),
  component: ResultPage,
});

const POS_LABEL = ["初", "二", "三", "四", "五", "上"];

function ResultPage() {
  const search = Route.useSearch();
  const fromSearch = parseCastSearch(search);
  const [fromSession, setFromSession] = useState<ReturnType<typeof loadCast>>(null);
  const [sessionChecked, setSessionChecked] = useState(false);

  useEffect(() => {
    if (fromSearch) {
      persistCast(fromSearch);
      setSessionChecked(true);
      return;
    }
    setFromSession(loadCast());
    setSessionChecked(true);
  }, [fromSearch]);

  const stored = fromSearch ?? fromSession;
  if (!fromSearch && !sessionChecked) {
    return <main className="mx-auto max-w-3xl px-4 py-16 text-fg-muted">正在展开卦象…</main>;
  }
  if (!stored) {
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="font-display text-2xl">还没有卦象</h1>
        <p className="mt-3 text-sm text-fg-muted">先起一卦，或从六十四卦里选一张卡。</p>
        <Button asChild className="mt-6">
          <Link to="/">回去起卦</Link>
        </Button>
      </main>
    );
  }

  const result = toCastResult(stored);
  const primary = getHexagram(result.primaryId);
  const relating = result.relatingId ? getHexagram(result.relatingId) : null;
  const reading = interpretCast(result.changingPositions.length, result.primaryId, result.relatingId);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs tracking-[0.3em] text-primary">解卦</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">
        {primary.symbol} {primary.name}
        {relating ? ` 之 ${relating.symbol} ${relating.name}` : ""}
      </h1>
      {stored.question ? <p className="mt-3 text-sm leading-6 text-fg-muted">问题：{stored.question}</p> : null}
      <p className="mt-2 text-sm text-fg-muted">
        {stored.method === "coins" ? "三钱法" : stored.method === "yarrow" ? "大衍筮法" : stored.method === "numbers" ? "数字起卦" : "选卦"}
        · {result.changingPositions.length === 0 ? "六爻皆静" : `${result.changingPositions.length} 爻动`}
        {result.changingPositions.length > 0
          ? ` · ${result.changingPositions.map((p) => `${POS_LABEL[p - 1]}爻`).join("、")}`
          : ""}
      </p>

      <section className="mt-6 rounded-[var(--radius-xl)] border border-border bg-bg-ink px-5 py-5 text-paper">
        <p className="text-xs tracking-[0.25em] text-paper/60">{reading.title}</p>
        <p className="mt-3 text-sm leading-7">{reading.summary}</p>
      </section>

      <div className="mt-6 space-y-6">
        <ChangingLines lines={result.lines} />
        <CardPanel
          card={primary}
          weight={reading.primaryWeight}
          caption={reading.primaryWeight === "main" || reading.primaryWeight === "equal" ? "本卦 · 当前局面" : "本卦 · 对照"}
        />
        {relating ? (
          <CardPanel
            card={relating}
            weight={reading.relatingWeight === "hidden" ? "support" : reading.relatingWeight}
            caption={reading.relatingWeight === "main" ? "之卦 · 主假设" : "之卦 · 可能去向"}
          />
        ) : null}
      </div>

      <ReflectionBlock
        question={stored.question}
        primaryId={primary.id}
        relatingId={relating?.id ?? null}
        method={stored.method}
        lines={result.lines}
        changingNote={`${reading.title}。${result.lines.map((v, i) => `${POS_LABEL[i]}${describeLine(v)}`).join("，")}`}
      />
    </main>
  );
}

function ReflectionBlock({
  question,
  primaryId,
  relatingId,
  method,
  lines,
  changingNote,
}: {
  question: string;
  primaryId: number;
  relatingId: number | null;
  method: "coins" | "yarrow" | "numbers" | "browse";
  lines: Array<6 | 7 | 8 | 9>;
  changingNote: string;
}) {
  const card = getHexagram(primaryId);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState("");
  const [verdict, setVerdict] = useState<Verdict>("unverified");
  const [saving, setSaving] = useState(false);
  const [aiText, setAiText] = useState("");
  const [aiBusy, setAiBusy] = useState(false);

  function save() {
    setSaving(true);
    try {
      saveLocalReading({
        question,
        method,
        lines,
        primaryId,
        relatingId,
        notes,
        verdict,
        reflections: answers,
      });
      toast.success("已保存在这个浏览器里");
    } catch {
      toast.error("这个浏览器不允许写入本地记录");
    } finally {
      setSaving(false);
    }
  }

  async function apply() {
    if (!question.trim()) {
      toast.error("先写下学习问题，才能做一次对照。");
      return;
    }
    setAiBusy(true);
    try {
      const res = await applyCardToQuestion({
        data: { question, hexagramId: primaryId, relatingId, changingNote },
      });
      if (res.ok) setAiText(res.text);
      else toast.error(res.error);
    } catch {
      toast.error("对照没有完成");
    } finally {
      setAiBusy(false);
    }
  }

  return (
    <section className="mt-10 rounded-[var(--radius-xl)] border border-border bg-paper p-5 sm:p-6">
      <h2 className="font-display text-xl">用五个问题验证这张卡</h2>
      <p className="mt-2 text-sm leading-6 text-fg-muted">
        卡片负责换观察角度。是否成立，要你用当前学习现场回答。保存只写进这个浏览器。
      </p>
      <div className="mt-5 space-y-5">
        {card.reflections.map((prompt, i) => (
          <label key={prompt} className="block text-sm">
            <span className="font-medium">{i + 1}. {prompt}</span>
            <Textarea
              className="mt-2 min-h-20"
              value={answers[prompt] ?? ""}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [prompt]: e.target.value }))}
            />
          </label>
        ))}
      </div>
      <fieldset className="mt-6">
        <legend className="text-sm font-medium">这个假设现在看起来如何？</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["unverified", "holds", "partial", "no"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setVerdict(value)}
              className={`rounded-full border px-3 py-1.5 text-xs ${verdict === value ? "border-primary bg-primary text-primary-fg" : "border-border text-fg-muted"}`}
            >
              {verdictLabel(value)}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="mt-5 block text-sm">
        现场笔记
        <Textarea className="mt-2" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </label>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" onClick={save} disabled={saving}>
          {saving ? "保存中" : "保存到本机记录"}
        </Button>
        <Button type="button" variant="secondary" onClick={() => void apply()} disabled={aiBusy}>
          {aiBusy ? "对照中" : "把这张卡套到问题上"}
        </Button>
      </div>
      {aiText ? (
        <div className="mt-5 whitespace-pre-wrap rounded-[var(--radius-md)] bg-muted px-4 py-3 text-sm leading-7">
          {aiText}
        </div>
      ) : null}
    </section>
  );
}
