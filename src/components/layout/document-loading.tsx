"use client";

import { useSyncExternalStore } from "react";
import { DictionaryLoader } from "@/components/brand/dictionary-loader";

function subscribe(onLoad: () => void) {
  window.addEventListener("load", onLoad);
  return () => window.removeEventListener("load", onLoad);
}

export function DocumentLoading() {
  const loaded = useSyncExternalStore(subscribe, () => document.readyState === "complete", () => false);
  return loaded ? null : <DictionaryLoader startup />;
}
