"use client";

import Link, { useLinkStatus } from "next/link";
import type { ComponentProps } from "react";
import { createPortal } from "react-dom";
import { DictionaryLoader } from "@/components/brand/dictionary-loader";

// 다음 경로의 화면이나 스켈레톤이 도착하기 전까지 현재 링크의 전환만 표시한다.
function PendingNavigation() {
  const { pending } = useLinkStatus();
  return pending ? createPortal(<DictionaryLoader />, document.body) : null;
}

export function PageLink({ children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link {...props}>
      {children}
      <PendingNavigation />
    </Link>
  );
}
