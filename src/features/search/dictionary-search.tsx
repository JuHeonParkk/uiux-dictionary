"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { SearchField } from "@/components/ui/search-field";
import type { SearchTerm } from "@/lib/search";
import { recentSearches, rememberSearch, saveRecent } from "./recent-searches";

type Props = Omit<ComponentProps<typeof SearchField>, "completion"> & {
  candidates: SearchTerm[];
};

export function DictionarySearch({ candidates, onValueChange, onSearch, inputRef, ...props }: Props) {
  const listId = useId();
  const localInput = useRef<HTMLInputElement>(null);
  const input = inputRef ?? localInput;
  const [recent, setRecent] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const history = !props.value.trim();
  const options = history ? recent : candidates.slice(0, 5).map((term) => term.nameKo);
  const expanded = open && options.length > 0;
  const selected = expanded && options[index] !== undefined ? index : -1;

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.isComposing || event.defaultPrevented || event.altKey || event.shiftKey) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable
        || event.target.closest('input,textarea,select,[role="textbox"],[role="combobox"]'))) return;
      const modifier = event.ctrlKey || event.metaKey;
      if (modifier ? event.key.toLowerCase() === "k" : event.key === "/") {
        event.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    }
    const field = input.current;
    document.addEventListener("keydown", shortcut);
    field?.setAttribute("aria-keyshortcuts", "/ Control+k Meta+k");
    return () => {
      document.removeEventListener("keydown", shortcut);
      field?.removeAttribute("aria-keyshortcuts");
    };
  }, [input]);

  function close() {
    setIndex(-1);
    setOpen(false);
  }

  function submit(value: string) {
    rememberSearch(value);
    input.current?.focus();
    close();
    onSearch(value);
  }

  function remove(value?: string) {
    const next = value ? recent.filter((item) => item !== value) : [];
    saveRecent(next);
    input.current?.focus();
    setIndex(-1);
    setRecent(next);
  }

  return (
    <div className="relative min-w-0 text-ink"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}>
      <SearchField {...props} inputRef={input}
        onSearch={submit}
        onValueChange={(value) => {
          setIndex(-1);
          setOpen(true);
          onValueChange(value);
        }}
        completion={{
          expanded,
          listId,
          activeId: selected < 0 ? undefined : listId + "-" + selected,
          onFocus: () => {
            setRecent(recentSearches());
            setOpen(true);
          },
          onKeyDown: (event) => {
            if (event.key === "Escape" && open) {
              event.preventDefault();
              close();
            } else if (event.key === "Enter" && selected >= 0) {
              event.preventDefault();
              submit(options[selected]);
            } else if (options.length && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
              event.preventDefault();
              const next = event.key === "ArrowDown" ? (selected + 1) % options.length
                : selected <= 0 ? options.length - 1 : selected - 1;
              setOpen(true);
              setIndex(next);
              requestAnimationFrame(() => document.getElementById(listId + "-" + next)?.scrollIntoView({ block: "nearest" }));
            }
          },
        }}
      />
      {expanded && (
        <div
          // WebKit에서는 버튼을 마우스로 눌러도 포커스가 옮겨지지 않아 click 전에 목록이 닫힐 수 있다.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-20 mt-2 grid max-h-[min(40dvh,352px)] gap-2 overflow-y-auto overscroll-contain rounded-lg border bg-paper p-2 shadow-md">
          {history && (
            <div className="type-label-sm flex flex-wrap items-center justify-between gap-2 px-2">
              최근 검색어
              <button type="button" className="min-h-11 text-primary hover:underline" onClick={() => remove()}>전체 삭제</button>
            </div>
          )}
          <div className={history ? "grid grid-cols-[minmax(0,1fr)_auto]" : "grid"}>
            <ul role="listbox" id={listId} aria-label={history ? "최근 검색어" : "추천 검색어"}>
              {options.map((value, i) => (
                <li key={value} id={listId + "-" + i} role="option" aria-selected={selected === i}
                  className="flex h-12 cursor-pointer items-center gap-2 rounded-md px-2 hover:bg-mist aria-selected:bg-selected aria-selected:text-primary"
                  onClick={() => submit(value)}>
                  <span className="truncate">{value}</span>
                  {!history && <span lang="en" className="type-small truncate text-slate">{candidates[i].nameEn}</span>}
                </li>
              ))}
            </ul>
            {history && (
              <div className="grid">
                {options.map((value) => (
                  <button key={value} type="button" aria-label={value + " 삭제"}
                    className="grid size-12 place-items-center rounded-md text-slate hover:bg-mist"
                    onClick={() => remove(value)}><X aria-hidden="true" size={18} /></button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
