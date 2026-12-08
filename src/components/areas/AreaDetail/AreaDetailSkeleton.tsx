/*
 * Holds the town page header's shape for the moment after a click, while the town streams in,
 * so nothing jumps when it arrives. Direct visits never see it: those pages are prerendered whole.
 */
export const AreaDetailSkeleton = () => (
  <div aria-hidden className="page-container animate-pulse pt-32 pb-16 md:pt-40 md:pb-24">
    <div className="h-4 w-48 rounded bg-white/5" />
    <div className="mt-8 h-4 w-32 rounded bg-white/5" />
    <div className="mt-6 h-14 w-3/4 rounded-lg bg-white/5" />
    <div className="mt-6 max-w-2xl space-y-3">
      <div className="h-4 rounded bg-white/5" />
      <div className="h-4 w-2/3 rounded bg-white/5" />
    </div>
  </div>
);
