"use client";

import { Bookmark } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { TermSlug } from "@/data/terms";

const key = "uilingo:bookmarks";
const empty: string[] = [];
const listeners = new Set<() => void>();
let current = empty;
let persistent = true;

function update(next: string[]) {
  current = next;
  listeners.forEach((notify) => notify());
}

function read() {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    update(Array.isArray(value) ? [...new Set(value.filter((s): s is string => typeof s === "string"))] : empty);
  } catch {
    persistent = false;
    update(empty);
  }
}

function sync(event: StorageEvent) {
  if (event.key === key || event.key === null) read();
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) {
    if (persistent) read();
    window.addEventListener("storage", sync);
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) window.removeEventListener("storage", sync);
  };
}

export function saveBookmarks(next: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
    persistent = true;
  } catch {
    persistent = false;
  }
  update(next);
}

export function useBookmarks() {
  const slugs = useSyncExternalStore(subscribe, () => current, () => empty);
  return { slugs, persistent };
}

export function BookmarkButton({ slug, name, compact = false }: { slug: TermSlug; name: string; compact?: boolean }) {
  const selected = useSyncExternalStore(subscribe, () => current.includes(slug), () => false);
  return (
    <Button size={compact ? "icon" : "sm"} variant={compact ? "ghost" : "outline"}
      className={compact ? "absolute top-2 right-2 aria-pressed:text-primary" : "aria-pressed:text-primary"}
      aria-label={name + " 즐겨찾기"} aria-pressed={selected}
      onClick={() => saveBookmarks(selected ? current.filter((id) => id !== slug) : [slug, ...current])}>
      <Bookmark aria-hidden="true" size={20} fill={selected ? "currentColor" : "none"} />
      {!compact && "즐겨찾기"}
    </Button>
  );
}
