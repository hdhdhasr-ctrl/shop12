import {
  Droplets,
  Sparkles,
  ShieldCheck,
  Sun,
  Leaf,
  Wind,
  HeartPulse,
  Feather,
} from "lucide-react";
import Reveal from "./Reveal";

const benefits = [
  {
    icon: Droplets,
    title: "Deep Hydration",
    desc: "Long-lasting moisture that locks in for hours.",
    span: "lg:col-span-2",
  },
  {
    icon: HeartPulse,
    title: "Nourishes Skin",
    desc: "Supports a healthy-looking complexion.",
  },
  {
    icon: ShieldCheck,
    title: "Blemish-Prone Safe",
    desc: "Gentle on acne-prone skin.",
  },
  {
    icon: Sun,
    title: "Reduces Shine",
    desc: "Helps balance excess oil for a matte finish.",
  },
  {
    icon: Sparkles,
    title: "Refines Pores",
    desc: "Improves the appearance of enlarged pores.",
    span: "lg:col-span-2",
  },
  {
    icon: Leaf,
    title: "Soothes Stress",
    desc: "Calms dry, irritated and stressed skin.",
    span: "lg:col-span-2",
  },
  {
    icon: Feather,
    title: "Featherlight",
    desc: "Non-sticky, never greasy formula.",
  },
  {
    icon: Wind,
    title: "Fast Absorbing",
    desc: "Sinks in instantly without residue.",
  },
];

const Benefits = () => {
  return (
    <section
      id="benefits"
      data-testid="benefits-section"
      className="relative py-24 sm:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
              Why It Works
            </span>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#1A2B1D]">
              Eight reasons your skin will <em className="text-[#4CAF50]">thank you</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="text-base sm:text-lg text-[#5C7360] leading-relaxed">
              Every drop is engineered to deliver instant comfort and visible
              calm — drawn from one of nature's most studied plants. Designed to
              feel like nothing, but work like everything.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <Reveal key={b.title} delay={i * 0.05} className={b.span || ""}>
                <div
                  data-testid={`benefit-card-${i}`}
                  className="group relative h-full bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl p-7 transition-all hover:-translate-y-1 hover:shadow-[0_18px_50px_-12px_rgba(76,175,80,0.25)] hover:border-[#4CAF50]/30 overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#4CAF50]/0 group-hover:bg-[#4CAF50]/10 transition-all duration-700 blur-2xl" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-[#4CAF50]/10 flex items-center justify-center mb-5 group-hover:bg-[#4CAF50] transition-colors duration-300">
                      <Icon className="w-5 h-5 text-[#4CAF50] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-[Cormorant_Garamond] text-2xl text-[#1A2B1D] mb-2">
                      {b.title}
                    </h3>
                    <p className="text-sm text-[#5C7360] leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
