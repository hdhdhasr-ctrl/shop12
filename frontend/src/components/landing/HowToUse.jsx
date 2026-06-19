import { Droplets, Hand, Sparkles, SunMedium } from "lucide-react";
import Reveal from "./Reveal";

const LIFESTYLE =
  "https://images.pexels.com/photos/3762758/pexels-photo-3762758.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900";

const steps = [
  {
    icon: Droplets,
    title: "Cleanse",
    desc: "Start with freshly washed, gently patted skin.",
  },
  {
    icon: Hand,
    title: "Apply",
    desc: "Take a pea-sized amount of cool aloe gel.",
  },
  {
    icon: Sparkles,
    title: "Massage",
    desc: "Glide upward in soft, circular motions until absorbed.",
  },
  {
    icon: SunMedium,
    title: "Glow",
    desc: "Enjoy soft, refreshed and hydrated skin all day.",
  },
];

const HowToUse = () => (
  <section
    id="how-to-use"
    data-testid="how-to-use-section"
    className="relative py-24 sm:py-32 bg-[#F4F8F2]"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <Reveal className="lg:col-span-5">
          <div className="rounded-[2rem] overflow-hidden aspect-[4/5]">
            <img
              src={LIFESTYLE}
              alt="Skincare routine"
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
              The Ritual
            </span>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight text-[#1A2B1D]">
              Four steps to <em className="text-[#4CAF50]">replenished</em> skin.
            </h2>
          </Reveal>

          <div className="mt-12 relative">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-[#4CAF50]/20" />
            <ol className="space-y-10">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal key={s.title} delay={i * 0.08}>
                    <li
                      data-testid={`step-${i}`}
                      className="relative pl-20"
                    >
                      <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-white border border-[#4CAF50]/30 flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(76,175,80,0.3)]">
                        <Icon className="w-5 h-5 text-[#4CAF50]" />
                      </div>
                      <div className="text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold">
                        Step 0{i + 1}
                      </div>
                      <h3 className="mt-1 font-[Cormorant_Garamond] text-3xl text-[#1A2B1D]">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-base text-[#5C7360] leading-relaxed max-w-md">
                        {s.desc}
                      </p>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          <Reveal delay={0.3}>
            <div
              data-testid="sleep-mask-note"
              className="mt-12 bg-white/70 backdrop-blur-xl border border-[#4CAF50]/20 rounded-2xl p-6 flex items-start gap-4"
            >
              <span className="shrink-0 w-10 h-10 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                <SunMedium className="w-5 h-5 text-[#4CAF50]" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold">
                  Pro Tip
                </div>
                <p className="mt-1 text-[#1A2B1D] font-[Cormorant_Garamond] text-xl">
                  Apply a thicker layer at night — works beautifully as an
                  overnight sleeping mask.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default HowToUse;
