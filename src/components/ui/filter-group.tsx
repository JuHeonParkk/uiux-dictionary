"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type FilterGroupProps<T extends string> = {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onValueChange: (value: T) => void;
};

export function FilterGroup<T extends string>({
  label, options, value, onValueChange,
}: FilterGroupProps<T>) {
  const name = useId();

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{label}</legend>
      <div className="flex gap-2 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:py-2 md:flex-wrap">
        {options.map((option) => (
          <label key={option.value} className="relative max-w-full shrink-0 cursor-pointer touch-manipulation">
            <input
              type="radio"
              className="peer sr-only"
              name={name}
              value={option.value}
              checked={option.value === value}
              onFocus={(event) => {
                if (window.matchMedia("(width < 48rem)").matches) {
                  event.currentTarget.parentElement?.scrollIntoView({ inline: "nearest", block: "nearest" });
                }
              }}
              onChange={() => onValueChange(option.value)}
            />
            <span
              className={cn(
                "type-label-sm flex min-h-11 items-center gap-2 rounded-full border bg-background px-2 py-2 md:px-4",
                "transition-colors motion-reduce:transition-none hover:border-primary hover:bg-muted hover:text-primary",
                "peer-checked:border-primary peer-checked:bg-selected peer-checked:text-primary peer-checked:ring-1 peer-checked:ring-inset peer-checked:ring-primary",
                "peer-focus-visible:-outline-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-ring",
              )}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
