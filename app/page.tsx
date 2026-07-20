import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";
import { MouseGlow } from "@/components/layout/MouseGlow";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { PageTransition } from "@/components/layout/PageTransition";
import { Hero } from "@/sections/Hero";
import { ForCreators } from "@/sections/ForCreators";
import { ForBrands } from "@/sections/ForBrands";
import { CreatorShowcase } from "@/sections/CreatorShowcase";
import { BrandShowcase } from "@/sections/BrandShowcase";
import { Process } from "@/sections/Process";
import { FAQ } from "@/sections/FAQ";
import { FinalCTA } from "@/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <MouseGlow />
      <Navbar />
      <PageTransition>
        <main>
          <Hero />
          <ForCreators />
          <ForBrands />
          <CreatorShowcase />
          <BrandShowcase />
          <Process />
          <FAQ />
          <FinalCTA />
        </main>
      </PageTransition>
      <Footer />
      <BackToTop />
    </>
  );
}
