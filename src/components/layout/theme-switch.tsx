"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const themes = {
  system: { label: "시스템", next: "light", icon: Monitor },
  light: { label: "라이트", next: "dark", icon: Sun },
  dark: { label: "다크", next: "system", icon: Moon },
} as const;

function current(): keyof typeof themes {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}

function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  function sync(event: StorageEvent) {
    if (event.key === "uilingo:theme" || event.key === null) {
      document.documentElement.dataset.theme = event.newValue ?? "system";
    }
  }
  window.addEventListener("storage", sync);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", sync);
  };
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, current, () => "system" as const);
  const { icon: Icon, label, next } = themes[theme];
  const name = "현재 " + label + " 테마 · " + themes[next].label + " 테마로 변경";
  return (
    <button type="button" className="grid size-11 shrink-0 place-items-center rounded-md text-primary hover:bg-muted"
      title={name} aria-label={name} onClick={() => {
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("uilingo:theme", next); } catch { /* 현재 탭에서는 계속 적용한다. */ }
      }}>
      <Icon aria-hidden="true" size={20} />
    </button>
  );
}
