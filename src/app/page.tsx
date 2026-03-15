import { Header } from "@/components/Header";
import { HeroBanner } from "@/components/HeroBanner";
import { FilterBar } from "@/components/FilterBar";
import { ProductCard } from "@/components/ProductCard";
import { Pagination } from "@/components/Pagination";
import { Footer } from "@/components/Footer";
import { MOCK_PRODUCTS } from "@/data/products";

export default function ProductListPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-8">
        <HeroBanner />
        <FilterBar />
        <section className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_PRODUCTS.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </section>
        <Pagination />
      </main>
      <Footer />
    </div>
  );
}
