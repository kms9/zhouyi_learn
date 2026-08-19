import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CardPanel } from "@/components/card-panel";
import { Button } from "@/components/ui/button";
import { getHexagram } from "@/data/hexagrams";
import { persistCast, toCastSearch } from "@/lib/session-cast";
import type { LineValue } from "@/lib/iching/types";

export const Route = createFileRoute("/hexagrams/$id")({
  component: HexagramPage,
});

function HexagramPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const n = Number(id);
  if (!Number.isInteger(n) || n < 1 || n > 64) {
    return (
      <main className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="font-display text-2xl">没有这一卦</h1>
        <Button asChild className="mt-6">
          <Link to="/hexagrams">回到图册</Link>
        </Button>
      </main>
    );
  }
  const card = getHexagram(n);

  function useAsHypothesis() {
    const lines = card.binary.split("").map((bit) => (bit === "1" ? 7 : 8)) as LineValue[];
    const cast = {
      method: "browse" as const,
      question: `直接对照：${card.name}｜${card.theme}`,
      lines,
      createdAt: new Date().toISOString(),
    };
    persistCast(cast);
    void navigate({
      to: "/result",
      search: toCastSearch(cast),
    });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/hexagrams" className="text-sm text-fg-muted hover:text-fg">
        全部卦卡
      </Link>
      <div className="mt-6">
        <CardPanel card={card} caption="学习情境卡" />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button type="button" onClick={useAsHypothesis}>
          用这一卦做假设
        </Button>
        <Button asChild variant="secondary">
          <Link to="/">重新起卦</Link>
        </Button>
      </div>
      <section className="mt-10">
        <h2 className="font-display text-lg">五个反思问题</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6">
          {card.reflections.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}
