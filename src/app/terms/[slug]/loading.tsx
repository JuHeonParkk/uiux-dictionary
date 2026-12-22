import { LoadingSection, Skeleton } from "@/components/ui/skeleton";

export default function TermDetailSkeleton() {
  return (
    <LoadingSection label="용어 설명을 불러오는 중…">
      <Skeleton className="h-11 w-24" />
      <div className="grid gap-2">
        <Skeleton className="h-9 w-64 md:h-12" />
        <Skeleton className="h-7 w-3/4" />
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,344px)_minmax(0,1fr)]">
        <Skeleton className="h-80 w-full rounded-xl bg-mist" />
        <div className="grid gap-6">
          <div className="grid gap-2">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
          <div className="grid gap-4 rounded-lg border bg-mist p-4">
            <Skeleton className="h-7 w-28" />
            <div className="grid gap-2">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-5/6" />
              <Skeleton className="h-5 w-3/4" />
            </div>
            <Skeleton className="h-12 w-full sm:w-32 sm:justify-self-end" />
          </div>
        </div>
      </div>
    </LoadingSection>
  );
}
