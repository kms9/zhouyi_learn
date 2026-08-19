import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { SiteHeader } from "./site-header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <footer className="border-t border-border py-8 text-center text-xs text-fg-subtle">
        抽到一卦，只把它当成一个可验证的假设。记录保存在这个浏览器里。数据来自《周易64卦学习情境反思卡》v3.1。
      </footer>
      <Toaster position="top-center" />
    </div>
  );
}
