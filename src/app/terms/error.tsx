"use client";

import { Button } from "@/components/ui/button";

export default function TermsError({ retry }: { retry: () => void }) {
  return (
    <div className="grid justify-items-start gap-4">
      <p role="alert">용어를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
      <Button onClick={retry}>다시 시도</Button>
    </div>
  );
}
