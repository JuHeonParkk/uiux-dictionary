"use client";

import { Check, Copy, LoaderCircle, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type CopyButtonProps = {
  text: string;
  disabled?: boolean;
};

const states = {
  idle: { label: "요청문 복사", icon: Copy, variant: "default", message: "" },
  pending: { label: "복사 중…", icon: LoaderCircle, variant: "default", message: "" },
  success: {
    label: "복사 완료",
    icon: Check,
    variant: "success",
    message: "요청문을 복사했어요.",
  },
  error: {
    label: "다시 시도",
    icon: RotateCcw,
    variant: "destructive",
    message: "복사할 수 없어요. 본문을 직접 선택해 주세요.",
  },
} as const;

export function CopyButton(props: CopyButtonProps) {
  // A different prompt starts a fresh session, even if a previous write is still pending.
  return <CopyAction key={props.text} {...props} />;
}

function CopyAction({ text, disabled }: CopyButtonProps) {
  const [state, setState] = useState<keyof typeof states>("idle");
  const pending = useRef(false);
  const { label, icon: Icon, variant, message } = states[state];

  useEffect(() => {
    if (state !== "success") return;
    const timer = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    if (pending.current || state === "success") return;
    pending.current = true;
    setState("pending");
    try {
      await navigator.clipboard.writeText(text);
      setState("success");
    } catch {
      setState("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Button
        className="w-full sm:w-40"
        variant={variant}
        disabled={disabled || !text.trim()}
        aria-busy={state === "pending"}
        onClick={copy}
      >
        <Icon
          size={18}
          aria-hidden="true"
          className={state === "pending" ? "motion-safe:animate-spin" : undefined}
        />
        {label}
      </Button>
      <p role="status" className={state === "error" ? "type-small text-destructive" : "sr-only"}>
        {message}
      </p>
    </div>
  );
}
