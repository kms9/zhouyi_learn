import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/", label: "起卦" },
  { to: "/hexagrams", label: "六十四卦" },
  { to: "/method", label: "方法" },
  { to: "/journal", label: "记录" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" className="flex shrink-0 items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-fg">观象</span>
          <span className="hidden text-xs text-fg-muted sm:inline">学习情境易</span>
        </Link>
        <nav className="flex items-center gap-0.5 overflow-x-auto text-sm">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-[var(--radius-sm)] px-2.5 py-2 text-fg-muted transition-colors hover:bg-muted hover:text-fg sm:px-3"
              activeProps={{ className: "text-fg bg-muted" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
