import { BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-stone-50 px-6 text-center">
      <BookOpen aria-hidden="true" className="size-12 text-emerald-700" strokeWidth={1.7} />
      <h1 className="text-5xl font-bold tracking-tight text-stone-900 sm:text-7xl">
        UI<span className="text-emerald-700">/</span>UX 사전
      </h1>
      <Badge variant="secondary" className="h-7 bg-emerald-100 px-3 text-emerald-900">
        서비스 준비 중
      </Badge>
    </main>
  );
}
