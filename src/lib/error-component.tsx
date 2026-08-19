import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-6 text-center">
      <TriangleAlert className="size-8 text-primary" strokeWidth={1.75} />
      <h1 className="font-display text-lg font-semibold">这一页没有顺利打开</h1>
      <p className="max-w-md text-sm break-words text-fg-muted">
        {error.message || "发生了未预期的错误。请刷新后再试。"}
      </p>
    </main>
  );
}
