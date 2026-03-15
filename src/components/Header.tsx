import Link from "next/link";

const navLinks = [
  { label: "Category", href: "#" },
  { label: "Brand", href: "#" },
  { label: "Contact", href: "#" },
  { label: "FAQ's", href: "#" },
];

export function Header() {
  return (
    <header className="flex h-[90px] w-full items-center justify-between border-b border-[var(--muted-border)] bg-white px-5 md:px-20">
      <div className="flex items-center gap-12">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-[var(--primary)]"
        >
          FashionHub
        </Link>
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium text-zinc-600 hover:text-[var(--primary)]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--muted)] text-zinc-600 transition-colors hover:bg-zinc-200"
          aria-label="Search"
        >
          <SearchIcon className="h-5 w-5" />
        </button>

        {/* Cart with badge */}
        <button
          type="button"
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--muted)] text-zinc-600 transition-colors hover:bg-zinc-200"
          aria-label="Cart"
        >
          <CartIcon className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-medium text-white">
            0
          </span>
        </button>

        {/* User profile */}
        <div className="flex items-center gap-3 rounded-full border border-[var(--muted-border)] bg-white pl-1 pr-4 py-1">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[var(--muted)] text-[var(--primary)] font-semibold">
            SJ
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-medium text-zinc-500">
              Good Morning!
            </span>
            <span className="text-sm font-semibold text-zinc-800">
              Scarlet Johnson
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function SearchIcon({ className }: { className?: string }) {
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
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}

function CartIcon({ className }: { className?: string }) {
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
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  );
}
