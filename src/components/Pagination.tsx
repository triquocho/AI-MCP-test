"use client";

const PAGES = [1, 2, 3, 4, 5, 6, 7];

export function Pagination() {
  return (
    <nav
      className="mx-auto mt-12 flex w-full max-w-[1280px] items-center justify-center gap-2 px-5"
      aria-label="Pagination"
    >
      <button
        type="button"
        className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-[var(--muted)] hover:text-zinc-900"
      >
        Previous
      </button>
      <div className="flex items-center gap-1">
        {PAGES.map((page) => (
          <button
            key={page}
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors ${
              page === 1
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--muted)] text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {page}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-[var(--muted)] hover:text-zinc-900"
      >
        Next
      </button>
    </nav>
  );
}
