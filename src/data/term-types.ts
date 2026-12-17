import type { CategoryId } from "./categories";

type Source = {
  title: string;
  url: string;
};

export type TermContent<Slug extends string = string> = {
  slug: Slug;
  nameKo: string;
  nameEn: string;
  category: CategoryId;
  aliases: readonly string[];
  searchPhrases: readonly [string, ...string[]];
  definition: string;
  useCase: string;
  example: string;
  comparisons: string;
  relatedSlugs: readonly [Slug] | readonly [Slug, Slug];
  prompt: string;
  sources: readonly [Source, ...Source[]];
  updatedAt: string;
};
