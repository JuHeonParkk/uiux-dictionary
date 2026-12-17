"use client";

import { Check } from "lucide-react";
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
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option.value} className="max-w-full cursor-pointer touch-manipulation">
            <input
              type="radio"
              className="peer sr-only"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onValueChange(option.value)}
            />
            <span
              className={cn(
                "type-label-sm flex min-h-11 items-center gap-2 rounded-full border bg-background px-4 py-2",
                "transition-colors motion-reduce:transition-none hover:border-primary hover:bg-muted hover:text-primary",
                "peer-checked:border-primary peer-checked:bg-selected peer-checked:text-primary",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
              )}
            >
              {option.value === value && <Check size={16} className="shrink-0" aria-hidden="true" />}
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
