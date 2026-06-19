import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const LEAF =
  "https://images.unsplash.com/photo-1765357285820-7f4f17fdcce9?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600";

const FinalCTA = () => (
  <section
    data-testid="final-cta-section"
    className="relative py-24 sm:py-32 overflow-hidden"
  >
    <div className="max-w-6xl mx-auto px-6 sm:px-12">
      <Reveal>
        <div className="relative rounded-[2.5rem] overflow-hidden bg-[#1A2B1D] text-white p-12 sm:p-20 text-center">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url(${LEAF})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              mixBlendMode: "luminosity",
            }}
          />
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#4CAF50]/30 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#4CAF50]/20 blur-3xl" />

          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A8D5A2]">
              Last Step
            </span>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-6xl font-light leading-tight">
              Give your skin the
              <br />
              <em className="text-[#A8D5A2]">hydration it deserves.</em>
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg text-white/70">
              Join 2,400+ skincare lovers who made aloe a daily ritual.
            </p>
            <a
              href="#buy"
              data-testid="final-cta-btn"
              className="group mt-10 inline-flex items-center gap-2 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-[#4CAF50] text-white text-sm font-medium tracking-wide hover:bg-[#3D8C40] transition-all hover:-translate-y-0.5 shadow-[0_12px_40px_-12px_rgba(76,175,80,0.7)]"
            >
              Order Yours Today
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default FinalCTA;
