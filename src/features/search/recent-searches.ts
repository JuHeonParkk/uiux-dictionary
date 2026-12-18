const recentKey = "uilingo.recent-searches.v1";

export function recentSearches(): string[] {
  try {
    const values: unknown = JSON.parse(localStorage.getItem(recentKey) ?? "[]");
    if (Array.isArray(values)) {
      return values.filter((item): item is string => typeof item === "string" && !!item.trim() && item.length <= 80).slice(0, 5);
    }
  } catch {
    // 비공개 브라우징, 저장소 차단, 이전 형식 등에서도 검색을 계속할 수 있다.
  }
  return [];
}

export function saveRecent(values: string[]) {
  try {
    if (values.length) localStorage.setItem(recentKey, JSON.stringify(values));
    else localStorage.removeItem(recentKey);
  } catch {
    // 저장 실패는 검색 결과에 영향을 주지 않는다.
  }
}

export function rememberSearch(value: string) {
  const query = value.trim();
  if (!query || query.length > 80) return;
  const others = recentSearches().filter((item) => item.toLowerCase() !== query.toLowerCase());
  saveRecent([query, ...others].slice(0, 5));
}
