"use client";

interface SkeletonLoaderProps {
  variant?: "list" | "card" | "detail" | "chart";
  count?: number;
}

export function SkeletonLoader({ variant = "card", count = 1 }: SkeletonLoaderProps) {
  const items = Array.from({ length: count });

  if (variant === "list") {
    return (
      <div className="space-y-4 w-full">
        {items.map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-xl border border-aqua-100 dark:border-navy-800 bg-white dark:bg-navy-800/50 p-4 animate-pulse"
          >
            <div className="space-y-2 flex-1">
              <div className="h-5 w-2/3 rounded bg-aqua-100 dark:bg-navy-700" />
              <div className="h-3.5 w-1/3 rounded bg-aqua-50 dark:bg-navy-800" />
            </div>
            <div className="h-8 w-8 rounded-full bg-aqua-100 dark:bg-navy-700 ml-4" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div className="space-y-6 w-full animate-pulse">
        <div className="h-9 w-1/3 rounded-xl bg-aqua-100 dark:bg-navy-700" />
        <div className="h-4 w-1/6 rounded bg-aqua-50 dark:bg-navy-850" />
        <div className="h-12 w-full rounded-xl bg-aqua-50 dark:bg-navy-800" />
        <div className="space-y-3 pt-4">
          <div className="h-4 w-full rounded bg-aqua-100 dark:bg-navy-700" />
          <div className="h-4 w-5/6 rounded bg-aqua-100 dark:bg-navy-700" />
          <div className="h-4 w-4/5 rounded bg-aqua-50 dark:bg-navy-800" />
          <div className="h-4 w-full rounded bg-aqua-100 dark:bg-navy-700" />
        </div>
      </div>
    );
  }

  if (variant === "chart") {
    return (
      <div className="w-full h-48 rounded-2xl border border-aqua-100 dark:border-navy-800 bg-white/70 dark:bg-navy-800/40 p-4 flex flex-col justify-between animate-pulse">
        <div className="h-5 w-1/3 rounded bg-aqua-100 dark:bg-navy-700" />
        <div className="flex items-end gap-2 h-28">
          <div className="w-full h-8 rounded bg-aqua-50 dark:bg-navy-800" />
          <div className="w-full h-16 rounded bg-aqua-100 dark:bg-navy-700" />
          <div className="w-full h-24 rounded bg-aqua-50 dark:bg-navy-800" />
          <div className="w-full h-12 rounded bg-aqua-100 dark:bg-navy-700" />
          <div className="w-full h-20 rounded bg-aqua-50 dark:bg-navy-800" />
        </div>
      </div>
    );
  }

  // Card Variant
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full">
      {items.map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-aqua-200 dark:border-navy-800 bg-white dark:bg-navy-800 p-6 shadow-lg shadow-aqua-100/20 dark:shadow-none animate-pulse flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-6 w-2/3 rounded-lg bg-aqua-100 dark:bg-navy-700" />
              <div className="h-6 w-6 rounded-full bg-aqua-50 dark:bg-navy-800" />
            </div>
            <div className="h-4 w-1/3 rounded bg-aqua-50 dark:bg-navy-800" />
          </div>
          <div className="mt-8 flex gap-2">
            <div className="h-9 flex-1 rounded-xl bg-aqua-50 dark:bg-navy-800" />
            <div className="h-9 flex-1 rounded-xl bg-aqua-100 dark:bg-navy-700" />
            <div className="h-9 flex-1 rounded-xl bg-aqua-50 dark:bg-navy-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
