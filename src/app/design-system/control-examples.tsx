"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FilterGroup } from "@/components/ui/filter-group";
import { SearchField } from "@/components/ui/search-field";
import { categories } from "@/data/categories";
import { CopyButton } from "@/features/prompt/copy-button";

const exampleOptions = [
  "전체",
  ...categories.filter(({ id }) => ["layout", "input", "overlay"].includes(id)).map(({ name }) => name),
].map((label) => ({ label, value: label }));

export function ControlExamples({ prompt }: { prompt: string }) {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [category, setCategory] = useState("전체");
  const [showError, setShowError] = useState(false);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <div className="grid min-w-0 gap-6">
        <div className="grid gap-2">
          <h2 className="type-h3">검색창과 분류 필터</h2>
          <SearchField
            label="용어 검색"
            value={input}
            onValueChange={(value) => {
              setInput(value);
              if (!value) setSubmitted("");
            }}
            onSearch={(value) => setSubmitted(value.trim())}
            error={showError ? "검색 결과를 불러오지 못했어요. 잠시 후 다시 시도해 주세요." : undefined}
          />
          <FilterGroup
            label="분류"
            options={exampleOptions}
            value={category}
            onValueChange={setCategory}
          />
          <div role="status" className="type-small flex flex-wrap gap-4 text-slate">
            <span>제출한 검색어 · {submitted || "없음"}</span>
            <span>선택한 분류 · {category}</span>
          </div>
          <label className="type-small flex min-h-11 w-fit cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={showError}
              onChange={(event) => setShowError(event.target.checked)}
            />
            검색 오류 상태 보기
          </label>
        </div>
        <div className="grid gap-2">
          <h2 className="type-h3">버튼과 배지</h2>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setInput("");
                setSubmitted("");
                setCategory("전체");
                setShowError(false);
              }}
            >
              초기화
            </Button>
            <Button disabled>비활성</Button>
            <Badge variant="secondary">오버레이</Badge>
            <Badge variant="success">성공</Badge>
            <Badge variant="destructive">오류</Badge>
          </div>
        </div>
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl bg-mist p-6">
        <h2 className="type-h3">AI 요청문</h2>
        <p className="whitespace-pre-wrap">{prompt}</p>
        <div className="grid gap-2">
          <p className="type-small text-slate">[ ] 안을 내 화면에 맞게 바꿔 보세요.</p>
          <CopyButton text={prompt} />
        </div>
      </div>
    </div>
  );
}
