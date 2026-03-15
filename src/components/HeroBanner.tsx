import Link from "next/link";

export function HeroBanner() {
  return (
    <section className="mx-auto mt-12 w-full max-w-[1280px] overflow-hidden rounded-2xl bg-[var(--banner-bg)] px-5 py-12 md:px-16 md:py-16">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="flex-1">
          <h2 className="max-w-md text-3xl font-bold leading-tight tracking-tight text-[var(--primary)] md:text-4xl">
            Grab Upto 50% Off On Selected Headphone
          </h2>
          <Link
            href="#"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-[var(--primary)] px-8 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Buy Now
          </Link>
        </div>
        <div className="relative h-48 w-full shrink-0 md:h-64 md:w-80">
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-white/50">
            <span className="text-sm text-zinc-500">Headphone image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
