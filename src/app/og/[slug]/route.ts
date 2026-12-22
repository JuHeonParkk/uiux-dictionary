import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { findTerm, terms } from "@/data/terms";
import { renderCard } from "./render-card";

export function generateStaticParams() {
  return terms.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: RouteContext<"/og/[slug]">) {
  const term = findTerm((await params).slug);
  if (!term) return new Response(null, { status: 404 });
  const font = await readFile(join(process.cwd(), "src/assets/uilingo-card.ttf"));
  return renderCard(term, font);
}
