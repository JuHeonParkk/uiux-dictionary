"use client";

import { ArrowLeft } from "lucide-react";
import { PageLink } from "@/components/layout/page-link";
import type { TermSlug } from "@/data/terms";
import { termsHref } from "@/lib/search";
import { useSearchConditions } from "./use-search-conditions";

export function SearchReturnLink() {
  const { query, category } = useSearchConditions();
  const href = termsHref(query, category);
  return (
    <PageLink href={href} className="type-label-sm flex min-h-11 w-fit items-center gap-2 text-primary hover:underline">
      <ArrowLeft aria-hidden="true" size={18} />
      {href === "/terms" ? "전체 용어" : "검색 결과"}
    </PageLink>
  );
}

export function RelatedLink({ slug, name }: { slug: TermSlug; name: string }) {
  const { query, category } = useSearchConditions();
  return (
    <PageLink className="type-label inline-flex min-h-11 items-center text-primary hover:underline"
      href={termsHref(query, category, slug)} prefetch={false}>
      {name}
    </PageLink>
  );
}
