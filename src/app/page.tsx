import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { LogoWall } from "@/components/LogoWall";
// import { About } from "@/components/About";
import { Strategy } from "@/components/Strategy";
import { Skills } from "@/components/Skills";
import { CaseStudies } from "@/components/CaseStudies";
import { AnalyticsProof } from "@/components/AnalyticsProof";
import { Reels } from "@/components/Reels";
import { ContentGallery } from "@/components/ContentGallery";
import { Experience } from "@/components/Experience";
import { Press } from "@/components/Press";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <LogoWall />
        {/* <About /> */}
        <Strategy />
        <Skills />
        <CaseStudies />
        <AnalyticsProof />
        <Reels />
        <ContentGallery />
        <Experience />
        <Press />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
