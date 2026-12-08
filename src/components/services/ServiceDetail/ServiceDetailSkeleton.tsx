/*
 * Holds the service hero's shape for the moment after a click, while the service streams in, so
 * nothing jumps when it arrives. Direct visits never see it: those pages are prerendered whole.
 */
export const ServiceDetailSkeleton = () => (
  <div aria-hidden className="page-container animate-pulse pt-32 pb-16 md:pt-40 md:pb-24">
    <div className="h-4 w-48 rounded bg-white/5" />
    <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
      <div>
        <div className="size-11 rounded-full bg-white/5" />
        <div className="mt-6 h-14 w-3/4 rounded-lg bg-white/5" />
        <div className="mt-6 space-y-3">
          <div className="h-4 rounded bg-white/5" />
          <div className="h-4 rounded bg-white/5" />
          <div className="h-4 w-2/3 rounded bg-white/5" />
        </div>
        <div className="mt-9 h-13 w-56 rounded-full bg-white/5" />
      </div>
      <div className="aspect-[4/3] rounded-card bg-white/5" />
    </div>
  </div>
);
