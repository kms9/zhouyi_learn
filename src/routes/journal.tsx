import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { HexagramGlyph } from "@/components/hexagram-glyph";
import { Button } from "@/components/ui/button";
import { getHexagram } from "@/data/hexagrams";
import {
  deleteLocalReading,
  listLocalReadings,
  verdictLabel,
  type LocalReading,
} from "@/lib/local-readings";
import { toCastSearch } from "@/lib/session-cast";
import type { LineValue } from "@/lib/iching/types";

export const Route = createFileRoute("/journal")({ component: JournalPage });

function JournalPage() {
  const [rows, setRows] = useState<LocalReading[] | null>(null);

  useEffect(() => {
    setRows(listLocalReadings());
  }, []);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs tracking-[0.3em] text-primary">记录</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">假设对照本</h1>
      <p className="mt-3 text-sm leading-6 text-fg-muted">
        记录只保存在这个浏览器里，不经过服务器。换设备、清站点数据或用无痕窗口，都带不走。
      </p>
      {rows === null ? (
        <div className="mt-8 h-32 animate-pulse rounded-[var(--radius-lg)] bg-muted" />
      ) : rows.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-lg)] border border-border bg-paper px-5 py-8 text-sm">
          还没有记录。
          <Button asChild className="ml-3" size="sm">
            <Link to="/">起一卦</Link>
          </Button>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {rows.map((row) => (
            <JournalItem
              key={row.id}
              row={row}
              onDelete={() => {
                deleteLocalReading(row.id);
                setRows(listLocalReadings());
              }}
            />
          ))}
        </ul>
      )}
    </main>
  );
}

function JournalItem({ row, onDelete }: { row: LocalReading; onDelete: () => void }) {
  const primary = getHexagram(row.primaryId);
  const relating = row.relatingId ? getHexagram(row.relatingId) : null;
  const lines = row.linesCsv.split("").map((n) => Number(n) as LineValue);
  const search = toCastSearch({
    method: row.method,
    question: row.question,
    lines,
    createdAt: row.createdAt,
  });
  return (
    <li className="rounded-[var(--radius-lg)] border border-border bg-paper p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-fg-subtle">{new Date(row.createdAt).toLocaleString("zh-CN")}</p>
          <h2 className="mt-1 font-display text-xl">
            {primary.symbol} {primary.name}
            {relating ? ` 之 ${relating.name}` : ""}
          </h2>
          <p className="mt-1 text-sm text-fg-muted">{row.question || "未写问题"}</p>
          <p className="mt-2 text-xs text-primary">{verdictLabel(row.verdict)}</p>
          {row.notes ? <p className="mt-2 text-sm">{row.notes}</p> : null}
        </div>
        <HexagramGlyph lines={lines} size="sm" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" asChild>
          <Link to="/result" search={search}>
            重看
          </Link>
        </Button>
        <Button size="sm" variant="ghost" onClick={onDelete}>
          删除
        </Button>
      </div>
    </li>
  );
}
