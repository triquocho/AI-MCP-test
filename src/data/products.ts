import type { ProductCardProps } from "@/components/ProductCard";

export const MOCK_PRODUCTS: ProductCardProps[] = Array.from({ length: 16 }, (_, i) => ({
  name: "TDX Sinkers",
  subtitle: "5 types of shoes available",
  price: "₹ 675.00",
  rating: 5,
  reviewCount: 121 + (i % 20),
}));
