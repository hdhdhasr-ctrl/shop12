import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";

const avatars = [
  "https://images.pexels.com/photos/2530364/pexels-photo-2530364.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
  "https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?crop=entropy&cs=srgb&fm=jpg&q=85&w=400",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=srgb&fm=jpg&q=85&w=400",
  "https://images.unsplash.com/photo-1662850886700-4ec19bd30d11?crop=entropy&cs=srgb&fm=jpg&q=85&w=400",
  "https://images.pexels.com/photos/31972448/pexels-photo-31972448.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
  "https://images.unsplash.com/photo-1506863530036-1efeddceb993?crop=entropy&cs=srgb&fm=jpg&q=85&w=400",
];

const reviews = [
  {
    name: "Amelia R.",
    role: "Combination skin",
    text: "My skin drinks this up. It calmed redness within days and my t-zone finally stopped looking shiny by noon.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Oily, acne-prone",
    text: "Lightweight, never sticky, and my breakouts have settled. It's the only gel I reach for at this point.",
    rating: 5,
  },
  {
    name: "Hannah L.",
    role: "Dry & sensitive",
    text: "I use it as a sleep mask and wake up with a face that looks rested and hydrated. Truly soothing.",
    rating: 5,
  },
  {
    name: "Mei T.",
    role: "Normal skin",
    text: "I love how cool it feels on application. It just makes everything calmer and dewier. Repurchasing.",
    rating: 4,
  },
  {
    name: "Sara K.",
    role: "Acne-prone",
    text: "The 300g jar lasts forever and a little goes a long way. Pores look smaller after a few weeks.",
    rating: 5,
  },
  {
    name: "Olivia M.",
    role: "Combination",
    text: "Layers beautifully under SPF and makeup. No pilling, no greasiness. A staple in my routine.",
    rating: 5,
  },
];

const Reviews = () => (
  <section
    id="reviews"
    data-testid="reviews-section"
    className="relative py-24 sm:py-32"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
            Loved by 2,400+
          </span>
          <h2 className="mt-4 max-w-2xl font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight text-[#1A2B1D]">
            Real reviews from <em className="text-[#4CAF50]">real skin</em>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div
            data-testid="average-rating"
            className="flex items-center gap-4 bg-white/70 backdrop-blur-xl border border-[#4CAF50]/20 rounded-full pl-2 pr-6 py-2"
          >
            <span className="w-12 h-12 rounded-full bg-[#4CAF50] text-white flex items-center justify-center font-[Cormorant_Garamond] text-2xl">
              4.8
            </span>
            <div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#4CAF50] text-[#4CAF50]"
                  />
                ))}
              </div>
              <div className="text-xs text-[#5C7360] mt-1">2,400+ verified reviews</div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.06}>
            <article
              data-testid={`review-card-${i}`}
              className="group h-full bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl p-7 transition-all hover:-translate-y-1 hover:border-[#4CAF50]/30 hover:shadow-[0_18px_50px_-12px_rgba(76,175,80,0.2)]"
            >
              <Quote className="w-6 h-6 text-[#4CAF50]/40 mb-4" />
              <p className="text-base text-[#1A2B1D] leading-relaxed font-[Cormorant_Garamond] text-xl">
                "{r.text}"
              </p>
              <div className="mt-6 pt-6 border-t border-[#1A2B1D]/10 flex items-center gap-4">
                <img
                  src={avatars[i]}
                  alt={r.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#1A2B1D]">{r.name}</div>
                  <div className="text-xs text-[#5C7360]">{r.role}</div>
                </div>
                <div className="flex">
                  {[...Array(r.rating)].map((_, k) => (
                    <Star
                      key={k}
                      className="w-3.5 h-3.5 fill-[#4CAF50] text-[#4CAF50]"
                    />
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
