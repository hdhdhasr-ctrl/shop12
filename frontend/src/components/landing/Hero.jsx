import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import Reveal from "./Reveal";

const HERO_IMG =
  "https://images.pexels.com/photos/12304752/pexels-photo-12304752.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900";
const LEAF_IMG =
  "https://images.unsplash.com/photo-1765357285820-7f4f17fdcce9?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200";

const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32"
    >
      {/* Background aloe leaves */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute -right-32 -top-20 w-[55%] h-[120%] opacity-25"
          style={{
            backgroundImage: `url(${LEAF_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="absolute -left-40 top-40 w-[420px] h-[420px] rounded-full bg-[#4CAF50]/15 blur-3xl" />
        <div className="absolute right-1/3 bottom-0 w-[260px] h-[260px] rounded-full bg-[#A8D5A2]/20 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left content */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur border border-[#4CAF50]/20 text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              New • 300g Hydrating Gel
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-[Cormorant_Garamond] text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.02] text-[#1A2B1D]">
              Instant Hydration.
              <br />
              <span className="italic text-[#4CAF50]">Natural</span> Aloe Care.
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-lg text-[#5C7360] leading-relaxed">
              Deeply moisturizes, soothes and refreshes your skin with every
              application. A featherlight 300g aloe gel formulated with
              hyaluronic acid, betaine &amp; bifida ferment — for skin that
              feels alive.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#buy"
                data-testid="hero-shop-now-btn"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#4CAF50] text-white text-sm font-medium tracking-wide hover:bg-[#3D8C40] transition-all hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_rgba(76,175,80,0.5)]"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#benefits"
                data-testid="hero-learn-more-btn"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#1A2B1D]/20 text-[#1A2B1D] text-sm font-medium tracking-wide hover:border-[#4CAF50] hover:text-[#4CAF50] transition-colors"
              >
                Learn More
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-12 flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#4CAF50] text-[#4CAF50]"
                    />
                  ))}
                </div>
                <span className="text-sm text-[#1A2B1D] font-medium">4.8/5</span>
                <span className="text-sm text-[#5C7360]">· 2,400+ reviews</span>
              </div>
              <div className="h-6 w-px bg-[#1A2B1D]/10 hidden sm:block" />
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-[#5C7360]">
                <span>Dermatologist Tested</span>
                <span className="w-1 h-1 rounded-full bg-[#4CAF50]" />
                <span>Cruelty Free</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right product image */}
        <div className="lg:col-span-5 relative">
          <Reveal delay={0.2}>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#E8F5E9] to-[#F5FAF1] border border-white/60 shadow-[0_30px_80px_-30px_rgba(76,175,80,0.35)]"
            >
              <img
                src={HERO_IMG}
                alt="LumaTrace Aloe Vera Moisturizing Gel 300g"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2B1D]/10 to-transparent" />

              {/* Floating glass card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-[#4CAF50] font-semibold">
                      Bestseller
                    </div>
                    <div className="mt-1 font-[Cormorant_Garamond] text-2xl text-[#1A2B1D]">
                      Aloe Vera Gel
                    </div>
                    <div className="text-sm text-[#5C7360]">
                      300g · For all skin types
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-[#5C7360] line-through">
                      $24.99
                    </div>
                    <div className="font-[Cormorant_Garamond] text-3xl text-[#1A2B1D]">
                      $14.99
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </Reveal>

          {/* Floating leaf accents */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-white/70 backdrop-blur-xl border border-[#4CAF50]/20 hidden lg:flex items-center justify-center"
          >
            <span className="font-[Cormorant_Garamond] italic text-sm text-[#4CAF50]">
              100% Aloe
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
