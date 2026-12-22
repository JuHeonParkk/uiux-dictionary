import { LoadingSection, Skeleton } from "@/components/ui/skeleton";

export function ComparisonSkeleton() {
  return (
    <LoadingSection label="비교 내용을 불러오는 중…">
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-11 w-36 rounded-full" />
        <Skeleton className="h-11 w-36 rounded-full" />
      </div>
      <div className="grid gap-2 rounded-xl bg-mist p-6">
        <Skeleton className="h-7 w-2/3 md:h-9" />
        <Skeleton className="h-6 w-5/6" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1].map((index) => (
          <div key={index} className="grid gap-2">
            <Skeleton className="h-7 w-44" />
            <Skeleton className="h-46 w-full rounded-lg bg-mist" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-6 w-5/6" />
            <Skeleton className="h-11 w-32" />
          </div>
        ))}
      </div>
    </LoadingSection>
  );
}
