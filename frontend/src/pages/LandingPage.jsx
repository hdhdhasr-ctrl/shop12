import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Marquee from "../components/landing/Marquee";
import Benefits from "../components/landing/Benefits";
import WhyLove from "../components/landing/WhyLove";
import Ingredients from "../components/landing/Ingredients";
import HowToUse from "../components/landing/HowToUse";
import Reviews from "../components/landing/Reviews";
import BuySection from "../components/landing/BuySection";
import Specifications from "../components/landing/Specifications";
import FAQ from "../components/landing/FAQ";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";
import StickyMobileBuy from "../components/landing/StickyMobileBuy";

const LandingPage = () => {
  return (
    <div
      data-testid="landing-page"
      className="min-h-screen bg-[#FAFAF8] text-[#1A2B1D] font-[Outfit] selection:bg-[#4CAF50]/30"
    >
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Benefits />
        <WhyLove />
        <Ingredients />
        <HowToUse />
        <Reviews />
        <BuySection />
        <Specifications />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileBuy />
    </div>
  );
};

export default LandingPage;
