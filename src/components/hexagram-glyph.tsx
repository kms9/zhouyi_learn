import { cn } from "@/lib/utils";
import { isChanging, linePolarity } from "@/lib/iching/lines";
import type { LineValue } from "@/lib/iching/types";

type Props = {
  lines: LineValue[];
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZES = {
  sm: { w: "w-16", gap: "gap-1", h: "h-1", mark: "size-1.5", yin: "gap-1" },
  md: { w: "w-24", gap: "gap-1.5", h: "h-1.5", mark: "size-2", yin: "gap-1.5" },
  lg: { w: "w-36", gap: "gap-2.5", h: "h-2.5", mark: "size-3", yin: "gap-2.5" },
};

export function HexagramGlyph({ lines, size = "md", className }: Props) {
  const s = SIZES[size];
  return (
    <div className={cn("flex flex-col-reverse", s.w, s.gap, className)} aria-hidden>
      {Array.from({ length: 6 }, (_, i) => {
        const value = lines[i];
        if (value === undefined) {
          return <div key={i} className={cn("w-full rounded-sm bg-border", s.h)} />;
        }
        const yang = linePolarity(value) === "yang";
        const moving = isChanging(value);
        return (
          <div key={i} className="relative flex items-center justify-center">
            {yang ? (
              <div className={cn("w-full rounded-sm bg-fg", s.h)} />
            ) : (
              <div className={cn("flex w-full", s.yin)}>
                <div className={cn("flex-1 rounded-sm bg-fg", s.h)} />
                <div className={cn("flex-1 rounded-sm bg-fg", s.h)} />
              </div>
            )}
            {moving ? (
              <span
                className={cn(
                  "absolute rounded-full border border-primary bg-paper",
                  s.mark,
                  value === 6 && "rounded-none border-0 bg-transparent",
                )}
              >
                {value === 6 ? (
                  <span className="relative block size-full">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-primary" />
                    <span className="absolute inset-y-0 left-1/2 w-px bg-primary" />
                  </span>
                ) : null}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
