/* The first stop for keyboard users: jumps past the header to the page content */
export const SkipLink = () => (
  <a
    href="#main"
    className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white focus-ring transition-transform focus:translate-y-0">
    Skip to content
  </a>
);
