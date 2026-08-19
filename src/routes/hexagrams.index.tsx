import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AtlasTile } from "@/components/card-panel";
import { Input } from "@/components/ui/input";
import { HEXAGRAMS } from "@/data/hexagrams";

export const Route = createFileRoute("/hexagrams/")({ component: AtlasPage });

function AtlasPage() {
  const [q, setQ] = useState("");
  const cards = useMemo(() => {
    const key = q.trim();
    if (!key) return HEXAGRAMS;
    return HEXAGRAMS.filter((card) =>
      `${card.id}${card.name}${card.theme}${card.verb}${card.situation}${card.signals}`.includes(key),
    );
  }, [q]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs tracking-[0.3em] text-primary">图册</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">六十四卦学习卡</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-fg-muted">
        每张卡只主问一个学习问题。点进去看诊断、动作、不能推出，以及和邻卦的区别。
      </p>
      <Input
        className="mt-6 max-w-md"
        value={q}
        placeholder="搜索卦名、主题或信号"
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {cards.map((card) => (
          <AtlasTile key={card.id} card={card} />
        ))}
      </div>
      {cards.length === 0 ? <p className="mt-10 text-sm text-fg-muted">没有匹配的卦卡。</p> : null}
    </main>
  );
}
