"use client";

import { Search, X } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SearchFieldProps = {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  onSearch: (value: string) => void;
  action?: string;
  placeholder?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  completion?: {
    expanded: boolean;
    listId: string;
    activeId?: string;
    onFocus: () => void;
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  };
  error?: string;
};

export function SearchField({
  label,
  value,
  onValueChange,
  onSearch,
  action,
  inputRef,
  completion,
  placeholder = "이름이나 생김새를 입력하세요",
  error,
}: SearchFieldProps) {
  const id = useId();
  const localRef = useRef<HTMLInputElement>(null);
  const input = inputRef ?? localRef;
  const composing = useRef(false);
  const [composition, setComposition] = useState<string | null>(null);
  const displayed = composition ?? value;

  return (
    <form
      action={action}
      role="search"
      aria-label={label}
      className="@container/search grid min-w-0 gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        if (!composing.current) onSearch(input.current?.value ?? value);
      }}
    >
      <label className="sr-only" htmlFor={id}>{label}</label>
      <div
        className={cn(
          "flex min-h-16 min-w-0 items-center gap-2 rounded-lg bg-background ps-4 pe-2 text-foreground",
          "ring-inset @max-[17rem]/search:flex-wrap @max-[17rem]/search:p-2",
          error
            ? "ring-2 ring-destructive focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring"
            : "ring-1 ring-input focus-within:ring-2 focus-within:ring-ring",
        )}
      >
        <Search size={20} className="hidden shrink-0 text-slate @[20rem]/search:block" aria-hidden="true" />
        <input
          ref={input}
          id={id}
          type={completion ? "text" : "search"}
          name="q"
          role={completion ? "combobox" : undefined}
          aria-expanded={completion?.expanded}
          aria-controls={completion?.expanded ? completion.listId : undefined}
          aria-activedescendant={completion?.activeId}
          aria-autocomplete={completion ? "list" : undefined}
          onFocus={completion?.onFocus}
          autoComplete="off"
          enterKeyHint="search"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder={placeholder}
          className="type-body min-h-12 min-w-0 flex-1 placeholder:text-slate focus-visible:outline-hidden [&::-webkit-search-cancel-button]:appearance-none"
          value={displayed}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
          onChange={(event) => {
            if (composing.current) setComposition(event.currentTarget.value);
            else onValueChange(event.currentTarget.value);
          }}
          onCompositionStart={() => { composing.current = true; }}
          onCompositionEnd={(event) => {
            composing.current = false;
            setComposition(null);
            onValueChange(event.currentTarget.value);
          }}
          onKeyDown={(event) => {
            if (composing.current || event.nativeEvent.isComposing) {
              if (event.key === "Enter") event.preventDefault();
              return;
            }
            completion?.onKeyDown(event);
          }}
        />
        {displayed && (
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
        <Button type="submit" className="min-w-18 @max-[17rem]/search:w-full">검색</Button>
      </div>
      {error && <p className="type-small text-destructive" role="alert" id={id + "-error"}>{error}</p>}
    </form>
  );
}
