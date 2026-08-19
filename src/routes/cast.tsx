import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { HexagramGlyph } from "@/components/hexagram-glyph";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  castFromClock,
  castFromNumbers,
  castYarrowLine,
  tossThreeCoins,
} from "@/lib/iching/cast";
import { describeLine } from "@/lib/iching/lines";
import { persistCast, toCastSearch } from "@/lib/session-cast";
import { cn } from "@/lib/utils";
import type { CastMethod, LineValue } from "@/lib/iching/types";

type Search = { m: CastMethod; q: string };

export const Route = createFileRoute("/cast")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    m:
      search.m === "yarrow" || search.m === "numbers" || search.m === "coins"
        ? search.m
        : "coins",
    q: typeof search.q === "string" ? search.q : "",
  }),
  component: CastPage,
});

const POS_LABEL = ["", "初", "二", "三", "四", "五", "上"];

function CastPage() {
  const { m, q } = Route.useSearch();
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs tracking-[0.3em] text-primary">起卦</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">
        {m === "coins" ? "三钱法" : m === "yarrow" ? "大衍筮法" : "数字起卦"}
      </h1>
      {q ? <p className="mt-3 text-sm leading-6 text-fg-muted">问题：{q}</p> : null}
      <p className="mt-2 text-sm leading-6 text-fg-muted">
        爻从下往上记录。少阳 7、少阴 8 安静；老阳 9、老阴 6 为变爻。
      </p>
      {m === "coins" ? <CoinCast question={q} /> : null}
      {m === "yarrow" ? <YarrowCast question={q} /> : null}
      {m === "numbers" ? <NumberCast question={q} /> : null}
    </main>
  );
}

function finish(method: CastMethod, question: string, lines: LineValue[], navigate: ReturnType<typeof useNavigate>) {
  const cast = {
    method,
    question,
    lines,
    createdAt: new Date().toISOString(),
  };
  persistCast(cast);
  void navigate({ to: "/result", search: toCastSearch(cast) });
}

function CoinCast({ question }: { question: string }) {
  const navigate = useNavigate();
  const [lines, setLines] = useState<LineValue[]>([]);
  const [faces, setFaces] = useState<Array<"yang" | "yin"> | null>(null);
  const [busy, setBusy] = useState(false);

  function toss() {
    if (lines.length >= 6 || busy) return;
    setBusy(true);
    const result = tossThreeCoins();
    setFaces(result.faces);
    window.setTimeout(() => {
      const next = [...lines, result.value];
      setLines(next);
      setBusy(false);
      if (next.length === 6) finish("coins", question, next, navigate);
    }, 420);
  }

  return (
    <div className="mt-8">
      <div className="flex justify-center gap-4">
        {(faces ?? ["yang", "yin", "yang"]).map((face, i) => (
          <Coin key={`${face}-${i}`} face={face} spinning={busy} />
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-fg-muted">
        字面为阳 3，背面为阴 2。三钱合计 6 / 7 / 8 / 9。
      </p>
      <LineProgress lines={lines} />
      {lines.length < 6 ? (
        <Button className="mx-auto mt-8 flex" size="lg" onClick={toss} disabled={busy}>
          投第 {lines.length + 1} 爻
        </Button>
      ) : null}
    </div>
  );
}

function YarrowCast({ question }: { question: string }) {
  const navigate = useNavigate();
  const [lines, setLines] = useState<LineValue[]>([]);
  const [last, setLast] = useState<{ remainders: number[]; leftover: number; value: LineValue } | null>(null);
  const [busy, setBusy] = useState(false);

  function nextLine() {
    if (lines.length >= 6 || busy) return;
    setBusy(true);
    const result = castYarrowLine();
    setLast(result);
    window.setTimeout(() => {
      const next = [...lines, result.value];
      setLines(next);
      setBusy(false);
      if (next.length === 6) finish("yarrow", question, next, navigate);
    }, 380);
  }

  return (
    <div className="mt-8">
      <div className="rounded-[var(--radius-lg)] border border-border bg-paper p-5 text-sm leading-6">
        <p>取五十策，其一不用，以四十九策三变成爻。余策 5 或 4 记 3，9 或 8 记 2。</p>
        {last ? (
          <p className="mt-3 text-fg-muted">
            本爻三变余策：{last.remainders.join("、")}，剩 {last.leftover} 策 → {describeLine(last.value)}
          </p>
        ) : null}
      </div>
      <LineProgress lines={lines} />
      {lines.length < 6 ? (
        <Button className="mx-auto mt-8 flex" size="lg" onClick={nextLine} disabled={busy}>
          演算第 {lines.length + 1} 爻
        </Button>
      ) : null}
    </div>
  );
}

function NumberCast({ question }: { question: string }) {
  const navigate = useNavigate();
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [error, setError] = useState("");

  function parse(raw: string) {
    const n = Number(raw);
    return Number.isInteger(n) && n > 0 ? n : null;
  }

  function run(aa: number, bb: number) {
    const lines = castFromNumbers(aa, bb);
    finish("numbers", question, lines, navigate);
  }

  return (
    <form
      className="mt-8 space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const aa = parse(a);
        const bb = parse(b);
        if (!aa || !bb) {
          setError("请输入两个正整数。");
          return;
        }
        setError("");
        run(aa, bb);
      }}
    >
      <p className="text-sm leading-6 text-fg-muted">
        上卦 = 第一个数 ÷ 8 的余数，下卦 = 第二个数 ÷ 8 的余数，动爻 = 两数之和 ÷ 6 的余数。余 0 记作 8 或 6。八卦序：乾1 兑2 离3 震4 巽5 坎6 艮7 坤8。
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          上卦用数
          <Input className="mt-2" inputMode="numeric" value={a} onChange={(e) => setA(e.target.value)} />
        </label>
        <label className="text-sm">
          下卦用数
          <Input className="mt-2" inputMode="numeric" value={b} onChange={(e) => setB(e.target.value)} />
        </label>
      </div>
      {error ? <p className="text-sm text-primary">{error}</p> : null}
      <div className="flex flex-wrap gap-3">
        <Button type="submit">起卦</Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            const clock = castFromClock();
            setA(String(clock.a));
            setB(String(clock.b));
            finish("numbers", question, clock.lines, navigate);
          }}
        >
          用此刻时间
        </Button>
      </div>
    </form>
  );
}

function LineProgress({ lines }: { lines: LineValue[] }) {
  return (
    <div className="mt-8 flex items-end justify-center gap-8">
      <HexagramGlyph lines={lines} size="lg" />
      <ol className="space-y-1 text-sm">
        {[6, 5, 4, 3, 2, 1].map((pos) => {
          const value = lines[pos - 1];
          return (
            <li key={pos} className={value ? "text-fg" : "text-fg-subtle"}>
              {POS_LABEL[pos]}
              {value ? ` · ${describeLine(value)}` : " · 待成"}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Coin({ face, spinning }: { face: "yang" | "yin"; spinning: boolean }) {
  return (
    <div
      className={cn(
        "grid size-16 place-items-center rounded-full border-2 border-fg font-display text-lg shadow-sm transition-transform duration-[var(--motion-fast)]",
        face === "yang" ? "bg-fg text-paper" : "bg-paper text-fg",
        spinning && "rotate-180",
      )}
    >
      {face === "yang" ? "阳" : "阴"}
    </div>
  );
}
