/* The form's inputs: dark glass, a brand border and ring on focus, red border when invalid */
export const INPUT_CLASS =
  'block w-full rounded-xl border border-line-strong bg-white/[0.03] px-4 py-3 text-base text-text placeholder:text-subtle transition-[border-color,background-color] duration-200 outline-none hover:border-white/25 focus:border-brand-soft focus:bg-white/[0.05] focus:ring-2 focus:ring-brand-soft aria-invalid:border-danger';

/* A select styled like the inputs, with its own chevron. A class can't hold a space, hence %20. */
export const SELECT_CLASS = `${INPUT_CLASS} bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%23a3a3ad'%20stroke-width='2'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] appearance-none bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat pr-11`;
