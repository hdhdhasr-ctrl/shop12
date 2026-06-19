import { Droplet, Flower2, Wind } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  {
    icon: Droplet,
    title: "Hydrates",
    text: "Sodium Hyaluronate draws in moisture to plump and revive thirsty skin from within, restoring a dewy, glassy finish.",
  },
  {
    icon: Flower2,
    title: "Soothes",
    text: "A calming aloe-rich complex relieves redness, irritation and the burn of long days — comfort, bottled.",
  },
  {
    icon: Wind,
    title: "Refreshes",
    text: "Lightweight and breathable, it sinks in fast leaving skin feeling cool, awake and ready for anything.",
  },
];

const WhyLove = () => (
  <section
    data-testid="why-love-section"
    className="relative py-24 sm:py-32 bg-[#F4F8F2]"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-12">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
          Why customers love it
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 max-w-3xl font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight text-[#1A2B1D]">
          Three things it does <em className="text-[#4CAF50]">beautifully</em>.
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <Reveal key={it.title} delay={0.1 + i * 0.1}>
              <div
                data-testid={`why-love-${it.title.toLowerCase()}`}
                className="group h-full pt-10 md:pt-14 border-t border-[#1A2B1D]/10"
              >
                <div className="flex items-center gap-3 text-[#4CAF50] mb-6">
                  <Icon className="w-6 h-6" />
                  <span className="text-xs uppercase tracking-[0.25em] font-semibold">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-[Cormorant_Garamond] text-4xl sm:text-5xl text-[#1A2B1D] mb-5 leading-none">
                  {it.title}.
                </h3>
                <p className="text-base text-[#5C7360] leading-relaxed max-w-sm">
                  {it.text}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyLove;
