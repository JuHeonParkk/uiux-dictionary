import type { CategoryId } from "@/data/categories";
import type { Term, TermSlug } from "@/data/terms";

export type SearchTerm = Pick<Term,
  "slug" | "nameKo" | "nameEn" | "category" | "definition" | "aliases" | "searchPhrases"
>;

// 상세 본문은 서버에 두고, 단일 결과 추천에 필요한 연결 정보만 따로 전달한다.
export function getSearchData(terms: readonly Term[]) {
  const items = terms.map(({ slug, nameKo, nameEn, category, definition, aliases, searchPhrases }) => ({
    slug, nameKo, nameEn, category, definition, aliases, searchPhrases,
  }));
  const related = new Map(terms.map((term) => [term.slug, term.relatedSlugs]));
  return { items, related };
}

export type SearchData = ReturnType<typeof getSearchData>;

function normalize(text: string) {
  return text.normalize("NFC").toLowerCase().replace(/[\s_‐‑–—-]+/g, "");
}

const initials = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const initialQuery = /^[ㄱ-ㅎ]+$/;

function consonants(text: string) {
  return text.replace(/[가-힣]/g, (letter) => initials[Math.floor((letter.charCodeAt(0) - 0xac00) / 588)]);
}

// 한 글자 누락·추가·교체 또는 인접 글자 순서가 바뀐 경우만 제안한다.
function near(a: string, b: string) {
  if (a.length < 2 || b.length < 2 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  return a.slice(i + 1) === b.slice(i + 1)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function matchRange(text: string, query: string) {
  const key = normalize(query);
  if (!key) return;
  const source = initialQuery.test(key) ? consonants(normalize(text)) : normalize(text);
  const start = source.indexOf(key);
  if (start < 0) return;
  const positions = Array.from(text.matchAll(/[^\s_‐‑–—-]/g), (match) => match.index);
  return { start: positions[start], end: positions[start + key.length - 1] + 1 };
}

function indexTerm(term: SearchTerm) {
  const names = [term.nameKo, term.nameEn].map(normalize);
  const aliases = term.aliases.map(normalize);
  return {
    term, names, aliases,
    initials: [names[0], ...aliases].map(consonants),
    phrases: term.searchPhrases.map(normalize),
  };
}

function rank({ names, aliases, phrases, initials }: ReturnType<typeof indexTerm>, key: string) {
  if (names.includes(key)) return 0;
  if (aliases.includes(key)) return 1;
  if (phrases.includes(key)) return 2;
  if (names.some((name) => name.includes(key))
    || aliases.some((alias) => alias.includes(key))
    || phrases.some((phrase) => phrase.includes(key) || key.includes(phrase))) return 3;
  if (initialQuery.test(key)) {
    if (initials[0] === key) return 4;
    if (initials[0].startsWith(key)) return 5;
    if (initials.some((value) => value.startsWith(key))) return 6;
    if (initials.some((value) => value.includes(key))) return 7;
  }
  return null;
}

export function createTermSearch({ items, related }: SearchData) {
  const indexed = items.map(indexTerm);
  const bySlug = new Map(items.map((term) => [term.slug, term]));
  const categories = new Set<string>(items.map((term) => term.category));
  const collator = new Intl.Collator("ko");
  // 입력 중인 값과 URL 반영 후의 값이 같으면 직전 한 건만 재사용한다.
  let previous: { key: string; filter: string; result: { matches: SearchTerm[]; suggestions: SearchTerm[] } } | undefined;

  return function searchTerms(query = "", category = "") {
    const key = normalize(query);
    const filter = categories.has(category) ? category : "";
    if (previous?.key === key && previous.filter === filter) return previous.result;
    const accepts = (term: SearchTerm) => !filter || term.category === filter;
    const matches = key
      ? indexed.flatMap((entry) => {
          if (!accepts(entry.term)) return [];
          const score = rank(entry, key);
          return score === null ? [] : [{ term: entry.term, score }];
        })
        .sort((a, b) => a.score - b.score || collator.compare(a.term.nameKo, b.term.nameKo))
        .map(({ term }) => term)
      : items.filter(accepts);

    const suggestions: SearchTerm[] = [];
    if (matches.length === 1) {
      const { slug } = matches[0];
      for (const id of new Set(related.get(slug))) {
        const term = bySlug.get(id);
        if (term && id !== slug && accepts(term)) suggestions.push(term);
        if (suggestions.length === 2) break;
      }
    }
    if (!matches.length && key.length >= 2 && !initialQuery.test(key)) {
      for (const { term, names, aliases, phrases } of indexed) {
        if (!accepts(term)) continue;
        const similar = (value: string) => near(key, value);
        if (names.some(similar) || aliases.some(similar) || (key.length >= 5 && phrases.some(similar))) {
          suggestions.push(term);
        }
        if (suggestions.length === 3) break;
      }
    }
    const result = { matches, suggestions };
    previous = { key, filter, result };
    return result;
  };
}

export function termsHref(query = "", category: CategoryId | "" = "", slug?: TermSlug) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query);
  if (category) params.set("category", category);
  const path = slug ? "/terms/" + slug : "/terms";
  return params.size ? path + "?" + params.toString() : path;
}
