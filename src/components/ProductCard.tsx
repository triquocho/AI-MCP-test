"use client";

export interface ProductCardProps {
  name: string;
  subtitle: string;
  price: string;
  rating: number;
  reviewCount: number;
  imagePlaceholder?: string;
}

export function ProductCard({
  name,
  subtitle,
  price,
  rating,
  reviewCount,
}: ProductCardProps) {
  return (
    <article className="flex w-full max-w-[305px] flex-col overflow-hidden rounded-2xl border border-[var(--muted-border)] bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Image area */}
      <div className="relative aspect-[305/303] w-full bg-[var(--muted)]">
        <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
          Product image
        </div>
        <button
          type="button"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-zinc-600 shadow-sm transition-colors hover:bg-white hover:text-red-500"
          aria-label="Add to wishlist"
        >
          <HeartIcon className="h-5 w-5" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <button
            type="button"
            className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1 px-5 py-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-zinc-800">{name}</h3>
          <span className="shrink-0 text-lg font-semibold text-zinc-800">
            {price}
          </span>
        </div>
        <p className="text-sm text-zinc-500">{subtitle}</p>
        <div className="flex items-center gap-1.5">
          <StarRating value={rating} />
          <span className="text-sm text-zinc-500">({reviewCount})</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 px-5 pb-5">
        <button
          type="button"
          className="flex-1 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Add To Cart
        </button>
        <button
          type="button"
          className="flex-1 rounded-lg border-2 border-[var(--primary)] py-2.5 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white"
        >
          Add Shortlist
        </button>
      </div>
    </article>
  );
}

function StarRating({ value }: { value: number }) {
  const full = Math.floor(value);
  const hasHalf = value % 1 >= 0.5;
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full || (i === full && hasHalf);
        return (
          <span
            key={i}
            className="text-[var(--star)]"
            style={{ color: filled ? "#f59e0b" : "#d4d4d4" }}
          >
            <StarIcon className="h-4 w-4" />
          </span>
        );
      })}
    </div>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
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
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  );
}
