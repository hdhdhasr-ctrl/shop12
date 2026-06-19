import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";

const StickyMobileBuy = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-testid="mobile-sticky-buy"
      className={`md:hidden fixed bottom-4 left-4 right-4 z-50 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-32 opacity-0"
      }`}
    >
      <div className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-full shadow-[0_18px_50px_-12px_rgba(76,175,80,0.4)] p-2 flex items-center gap-3">
        <div className="pl-3 flex-1">
          <div className="text-xs uppercase tracking-[0.18em] text-[#4CAF50] font-semibold">
            Aloe Gel 300g
          </div>
          <div className="text-sm text-[#1A2B1D] font-[Cormorant_Garamond] text-lg leading-none mt-0.5">
            $14.99 <span className="text-xs text-[#5C7360] line-through">$24.99</span>
          </div>
        </div>
        <a
          href="#buy"
          data-testid="mobile-sticky-buy-btn"
          className="inline-flex items-center gap-2 bg-[#4CAF50] text-white text-sm font-medium px-5 py-3 rounded-full hover:bg-[#3D8C40] transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          Shop Now
        </a>
      </div>
    </div>
  );
};

export default StickyMobileBuy;
