export default function ProjectCardSkeleton() {
  return (
    <div
      className="border-r border-b border-hairline bg-surface p-6 flex flex-col justify-between gap-5"
      aria-hidden="true"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="h-3.5 w-32 rounded-sm bg-elevated skeleton-shimmer" />
          <div className="h-3.5 w-16 rounded-sm bg-elevated skeleton-shimmer" />
        </div>
        <div className="h-6 w-3/5 rounded-sm bg-elevated skeleton-shimmer mb-2" />
        <div className="h-3.5 w-4/5 rounded-sm bg-elevated skeleton-shimmer mb-4" />
        <div className="w-full aspect-video rounded-sm bg-elevated border border-hairline skeleton-shimmer mb-4" />
        <div className="space-y-2 mb-4">
          <div className="h-3 w-full rounded-sm bg-elevated skeleton-shimmer" />
          <div className="h-3 w-5/6 rounded-sm bg-elevated skeleton-shimmer" />
        </div>
      </div>

      <div className="space-y-3">
        <div className="h-8 w-full border-t border-hairline pt-2.5">
          <div className="h-3 w-2/3 rounded-sm bg-elevated skeleton-shimmer" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-hairline">
          <div className="h-7 w-16 rounded-sm bg-elevated skeleton-shimmer" />
          <div className="h-4 w-28 rounded-sm bg-elevated skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
