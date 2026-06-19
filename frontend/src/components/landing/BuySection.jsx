import { ShieldCheck, Truck, RefreshCw, Tag } from "lucide-react";
import ShopifyBuyButton from "../ShopifyBuyButton";
import Reveal from "./Reveal";

const HERO_IMG =
  "https://images.pexels.com/photos/12304752/pexels-photo-12304752.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900";

const BuySection = () => (
  <section
    id="buy"
    data-testid="buy-section"
    className="relative py-24 sm:py-32 bg-gradient-to-b from-white to-[#F4F8F2]"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-6">
          <div className="rounded-[2rem] overflow-hidden aspect-[4/5] max-w-lg">
            <img
              src={HERO_IMG}
              alt="LumaTrace Aloe Vera Moisturizing Gel 300g"
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
              Available Now
            </span>
            <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight text-[#1A2B1D]">
              LumaTrace Aloe Vera <em className="text-[#4CAF50]">Moisturizing Gel</em>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#5C7360] leading-relaxed max-w-lg">
              300g of cool, hydrating aloe — ready to soothe, balance and
              refresh. Free shipping on orders over $30.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <div
              data-testid="discount-banner"
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#4CAF50] text-white text-xs font-semibold uppercase tracking-[0.15em]">
                <Tag className="w-3.5 h-3.5" />
                Save 40%
              </span>
              <div className="flex items-baseline gap-3">
                <span
                  data-testid="compare-at-price"
                  className="text-lg text-[#5C7360] line-through decoration-[#4CAF50]/60 decoration-[1.5px]"
                >
                  $24.99
                </span>
                <span
                  data-testid="sale-price"
                  className="font-[Cormorant_Garamond] text-3xl text-[#1A2B1D]"
                >
                  $14.99
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-[#4CAF50] font-semibold">
                  Limited Offer
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              data-testid="shopify-buy-container"
              className="mt-6 bg-white/70 backdrop-blur-xl border border-white/60 rounded-3xl p-6 sm:p-8 shadow-[0_18px_50px_-12px_rgba(76,175,80,0.2)]"
            >
              <ShopifyBuyButton variant="full" testId="shopify-full-product" />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Truck, text: "Free shipping over $30" },
                { icon: ShieldCheck, text: "Dermatologist tested" },
                { icon: RefreshCw, text: "30-day happy returns" },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <li
                    key={b.text}
                    className="flex items-center gap-3 text-sm text-[#5C7360]"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#4CAF50]" />
                    </span>
                    {b.text}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default BuySection;
