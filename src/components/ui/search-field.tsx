"use client";

import { Search, X } from "lucide-react";
import { useId, useRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SearchFieldProps = {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  onSearch: (value: string) => void;
  placeholder?: string;
  error?: string;
};

export function SearchField({
  label,
  value,
  onValueChange,
  onSearch,
  placeholder = "이름이나 생김새를 입력하세요",
  error,
}: SearchFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const composing = useRef(false);

  return (
    <form
      role="search"
      aria-label={label}
      className="grid min-w-0 gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        if (!composing.current) onSearch(value.trim());
      }}
    >
      <label className="sr-only" htmlFor={id}>{label}</label>
      <div
        className={cn(
          "flex min-h-16 min-w-0 items-center gap-2 rounded-lg bg-background ps-4 pe-2 text-foreground",
          "ring-inset",
          error
            ? "ring-2 ring-destructive focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring"
            : "ring-1 ring-input focus-within:ring-2 focus-within:ring-ring",
        )}
      >
        <Search size={20} className="shrink-0 text-slate" aria-hidden="true" />
        <input
          ref={input}
          id={id}
          type="search"
          name="q"
          autoComplete="off"
          enterKeyHint="search"
          placeholder={placeholder}
          className="type-body min-h-12 min-w-0 flex-1 placeholder:text-slate focus-visible:outline-hidden [&::-webkit-search-cancel-button]:appearance-none"
          value={value}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
          onChange={(event) => onValueChange(event.target.value)}
          onCompositionStart={() => { composing.current = true; }}
          onCompositionEnd={() => { composing.current = false; }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (composing.current || event.nativeEvent.isComposing)) {
              event.preventDefault();
            }
          }}
        />
        {value && (
          <Button
            size="icon"
            variant="ghost"
            aria-label="검색어 지우기"
            onClick={() => {
              onValueChange("");
              input.current?.focus();
            }}
          >
            <X size={18} aria-hidden="true" />
          </Button>
        )}
        <Button type="submit" className="min-w-18">검색</Button>
      </div>
      {error && <p className="type-small text-destructive" role="alert" id={id + "-error"}>{error}</p>}
    </form>
  );
}
