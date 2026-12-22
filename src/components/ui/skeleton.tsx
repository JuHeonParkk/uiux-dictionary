import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className: string }) {
  return <span aria-hidden="true" className={cn("block max-w-full rounded-md bg-cloud", className)} />;
}

export function LoadingSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <noscript>내용을 보려면 브라우저에서 JavaScript를 켜 주세요.</noscript>
      <div role="status" className="[@media(scripting:none)]:hidden">
        <span className="sr-only">{label}</span>
        <div aria-hidden="true" className="grid gap-6 motion-safe:animate-pulse">
          {children}
        </div>
      </div>
    </>
  );
}
