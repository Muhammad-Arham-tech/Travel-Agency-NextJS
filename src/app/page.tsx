import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedTours } from "@/components/sections/FeaturedTours";
import { TrustSignals } from "@/components/sections/TrustSignals";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedTours />
      <TrustSignals />
    </main>
  );
}
