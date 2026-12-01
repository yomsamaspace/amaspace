import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo/config";
import {
  BusinessDivisionsSection,
  FeaturedProjectsSection,
  HeroSection,
  SpecializedSolutionsSection,
  ProductCatalogueSection,
  HomeEnquirySection,
} from "@/features/home/corporate-home";

export function HomeScreen() {
  return (
    <Screen>
      <Seo title={DEFAULT_TITLE} description={DEFAULT_DESCRIPTION} ogImage="/projects/bat-smart-boiler.webp" isHome />
      <HeroSection />
      <BusinessDivisionsSection />
      <ProductCatalogueSection />
      <FeaturedProjectsSection />
      <SpecializedSolutionsSection />
      <HomeEnquirySection />
    </Screen>
  );
}
