"use client";

import { Link2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ShareLink({ href }: { href: string }) {
  const [result, setResult] = useState({ href: "", url: "", copied: false });
  async function copy() {
    const url = new URL(href, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setResult({ href, url, copied: true });
    } catch {
      setResult({ href, url, copied: false });
    }
  }

  return (
    <div className="grid min-w-0 gap-2">
      <Button size="sm" variant="outline" onClick={copy}>
        <Link2 aria-hidden="true" size={18} />링크 복사
      </Button>
      <div role="status" className={result.href === href && !result.copied ? "grid gap-2" : "sr-only"}>
        {result.href === href && (result.copied ? "링크를 복사했어요." : (
          <label className="type-small grid gap-2">
            이 주소를 직접 복사해 주세요.
            <input readOnly className="min-h-11 min-w-0 rounded-md border p-2" value={result.url}
              onFocus={(event) => event.currentTarget.select()} />
          </label>
        ))}
      </div>
    </div>
  );
}
