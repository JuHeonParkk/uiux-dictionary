"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import type { SearchTerm } from "@/lib/search";

const storageKey = "uilingo:list-position";

export function rememberPosition(link: HTMLAnchorElement, slug: string) {
  const count = Number(link.closest("ul")?.dataset.visible);
  const offset = link.getBoundingClientRect().top;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({
      url: location.pathname + location.search, count, slug, offset, time: Date.now(),
    }));
  } catch { /* 저장이 제한된 환경에서도 상세 이동을 막지 않는다. */ }
}

export function useListPosition(
  list: RefObject<HTMLUListElement | null>, items: SearchTerm[],
  limit: number, expand: (count: number) => void, compact: boolean,
) {
  useLayoutEffect(() => {
    if (compact) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
      if (!saved || saved.url !== location.pathname + location.search) return;
      const index = items.findIndex(({ slug }) => slug === saved.slug);
      if (index < 0 || !Number.isInteger(saved.count) || !Number.isFinite(saved.offset)
        || Date.now() - saved.time > 30 * 60 * 1000) return;
      const count = Math.min(items.length, Math.max(index + 1, saved.count));
      if (limit < count) {
        const frame = requestAnimationFrame(() => expand(count));
        return () => cancelAnimationFrame(frame);
      }
      const link = list.current?.children[index]?.querySelector("a");
      if (!link) return;
      const frame = requestAnimationFrame(() => {
        sessionStorage.removeItem(storageKey);
        link.focus({ preventScroll: true });
        window.scrollBy(0, link.getBoundingClientRect().top - saved.offset);
      });
      return () => cancelAnimationFrame(frame);
    } catch { /* 잘못된 기록은 건너뛴다. */ }
  }, [compact, expand, items, limit, list]);
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const check = () => setVisible(window.scrollY > window.innerHeight);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  if (!visible) return null;
  return (
    <Button variant="outline" size="icon" aria-label="맨 위로"
      className="fixed right-4 bottom-4 z-10 rounded-full shadow-sm"
      onClick={() => {
        window.scrollTo(0, 0);
        document.querySelector<HTMLInputElement>('main input[name="q"]')?.focus({ preventScroll: true });
      }}>
      <ArrowUp size={20} aria-hidden="true" />
    </Button>
  );
}
