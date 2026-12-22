import { LoadingSection, Skeleton } from "@/components/ui/skeleton";
import { categories } from "@/data/categories";

export function TermListSkeleton() {
  return (
    <LoadingSection label="용어를 불러오는 중…">
      <div className="grid gap-4">
        <Skeleton className="h-11 w-36 md:h-12" />
        <Skeleton className="h-16 w-full rounded-lg bg-mist" />
        <div className="flex flex-wrap gap-2">
          {["전체", ...categories.map(({ name }) => name)].map((name) => (
            <span key={name} className="type-label-sm flex min-h-11 items-center rounded-full border bg-cloud px-2 text-transparent md:px-4">
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-4 border-t pt-6">
        <Skeleton className="h-7 w-48 md:h-9" />
        <div className="grid gap-6 md:grid-cols-2">
          {[0, 1].map((index) => (
            <div key={index} className="grid gap-2 rounded-lg border p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="grid gap-2">
                  <Skeleton className="h-6 w-28" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="h-7 w-20 rounded-full" />
              </div>
              <Skeleton className="aspect-[296/152] w-full max-w-[296px] justify-self-center rounded-lg bg-mist" />
              <Skeleton className="h-5 w-1/2 justify-self-center" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </LoadingSection>
  );
}
