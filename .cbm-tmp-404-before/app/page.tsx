import { FeaturedProducts } from "@/components/dashboard/featured-products";
import { Hero } from "@/components/dashboard/hero";
import { mockProducts } from "@/lib/mock-products";

export default function Home() {

  
  return (
    <>
      <Hero />
      <FeaturedProducts products={mockProducts} />
    </>
  );
}
