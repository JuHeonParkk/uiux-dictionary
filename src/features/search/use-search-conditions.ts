"use client";

import { useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";

export function useSearchConditions() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const category = categories.find(({ id }) => id === params.get("category"))?.id ?? "";
  return { query, category } as const;
}
