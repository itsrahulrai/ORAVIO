import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { HeroSlider } from "@/components/hero/HeroSlider";
import LazySection from "@/components/LazySection";

const CategorySection = dynamic(() =>
  import("@/components/categories/CategorySection").then((m) => m.CategorySection)
);
const PromoBanners = dynamic(() =>
  import("@/components/banner/PromoBanners").then((m) => m.PromoBanners)
);
const FeaturesSection = dynamic(() =>
  import("@/components/features/FeaturesSection").then((m) => m.FeaturesSection)
);
const FlashDeals = dynamic(() =>
  import("@/components/products/FlashDeals").then((m) => m.FlashDeals)
);
const PromoStrip = dynamic(() =>
  import("@/components/banner/PromoStrip").then((m) => m.PromoStrip)
);
const BestSelling = dynamic(() =>
  import("@/components/products/BestSelling").then((m) => m.BestSelling)
);
const CategoryPromotionGrid = dynamic(() =>
  import("@/components/categories/CategoryPromotionGrid").then((m) => m.CategoryPromotionGrid)
);
const TopCategories = dynamic(() =>
  import("@/components/categories/TopCategories").then((m) => m.TopCategories)
);
const TopBrands = dynamic(() =>
  import("@/components/brands/TopBrands").then((m) => m.TopBrands)
);
const MoreProducts = dynamic(() =>
  import("@/components/products/MoreProducts").then((m) => m.MoreProducts)
);
const Newsletter = dynamic(() =>
  import("@/components/newsletter/Newsletter").then((m) => m.Newsletter)
);
const Footer = dynamic(() =>
  import("@/components/footer/Footer").then((m) => m.Footer)
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Novara",
  description:
    "Premium multi-vendor marketplace offering fashion, electronics, home & living, beauty and more.",
  url: "https://novara-marketplace.example.com",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <HeroSlider />

        <LazySection minHeight={400}>
          <CategorySection />
        </LazySection>

        <LazySection minHeight={300}>
          <PromoBanners />
        </LazySection>

        <LazySection minHeight={200}>
          <FeaturesSection />
        </LazySection>

        <LazySection minHeight={500}>
          <FlashDeals />
        </LazySection>

        <LazySection minHeight={150}>
          <PromoStrip />
        </LazySection>

        <LazySection minHeight={500}>
          <BestSelling />
        </LazySection>

        <LazySection minHeight={400} rootMargin="400px">
          <CategoryPromotionGrid />
        </LazySection>

        <LazySection minHeight={350} rootMargin="400px">
          <TopCategories />
        </LazySection>

        <LazySection minHeight={250} rootMargin="400px">
          <TopBrands />
        </LazySection>

        <LazySection minHeight={500} rootMargin="500px">
          <MoreProducts />
        </LazySection>

        <LazySection minHeight={250} rootMargin="500px">
          <Newsletter />
        </LazySection>
      </main>

      <LazySection minHeight={400} rootMargin="500px">
        <Footer />
      </LazySection>
    </>
  );
}