"use client";

const filters = [
  "Headphone type",
  "Price",
  "Review",
  "Color",
  "Material",
  "Offer",
];

export function FilterBar() {
  return (
    <div className="mx-auto mt-10 flex w-full max-w-[1280px] flex-wrap items-center gap-3 px-5">
      {filters.map((label) => (
        <FilterDropdown key={label} label={label} />
      ))}
      <div className="ml-auto">
        <FilterDropdown label="Headphone type" />
      </div>
    </div>
  );
}

function FilterDropdown({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="flex h-9 items-center gap-2 rounded-lg border border-[var(--muted-border)] bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-[var(--muted)]"
    >
      {label}
      <ChevronDownIcon className="h-4 w-4 text-zinc-500" />
    </button>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}
