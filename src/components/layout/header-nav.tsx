"use client";

import { ThemeSwitch } from "./theme-switch";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function HeaderNav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <nav ref={nav} aria-label="주요 메뉴" className="relative flex items-center gap-2"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <ThemeSwitch />
      <button type="button" className="grid size-11 place-items-center rounded-md hover:bg-muted md:hidden"
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"} ref={button} aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div id={id} onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
      }} className={(open ? "grid" : "hidden") + " absolute top-full right-0 z-40 mt-2 w-max max-w-[calc(100vw-32px)] gap-2 rounded-lg border bg-background p-2 shadow-md md:static md:mt-0 md:flex md:w-auto md:flex-wrap md:gap-6 md:border-0 md:p-0 md:shadow-none"}>
        {children}
      </div>
    </nav>
  );
}
