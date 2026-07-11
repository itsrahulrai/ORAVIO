import { Header } from "@/components/layout/Header";
import { HeroSlider } from "@/components/hero/HeroSlider";
import { CategorySection } from "@/components/categories/CategorySection";
import { PromoBanners } from "@/components/banner/PromoBanners";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { FlashDeals } from "@/components/products/FlashDeals";
import { PromoStrip } from "@/components/banner/PromoStrip";
import { BestSelling } from "@/components/products/BestSelling";
import { CategoryPromotionGrid } from "@/components/categories/CategoryPromotionGrid";
import { TopCategories } from "@/components/categories/TopCategories";
import { TopBrands } from "@/components/brands/TopBrands";
import { MoreProducts } from "@/components/products/MoreProducts";
import { Newsletter } from "@/components/newsletter/Newsletter";
import { Footer } from "@/components/footer/Footer";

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
        <CategorySection />
        <PromoBanners />
        <FeaturesSection />
        <FlashDeals />
        <PromoStrip />
        <BestSelling />
        <CategoryPromotionGrid />
        <TopCategories />
        <TopBrands />
        <MoreProducts />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
