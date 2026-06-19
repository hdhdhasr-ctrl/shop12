import { Leaf, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => (
  <footer
    data-testid="site-footer"
    className="bg-[#F4F8F2] border-t border-[#4CAF50]/10 pt-20 pb-12"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-9 h-9 rounded-full bg-[#4CAF50]/10 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#4CAF50]" />
            </span>
            <span className="font-[Cormorant_Garamond] text-2xl text-[#1A2B1D]">
              LumaTrace
            </span>
          </div>
          <p className="text-sm text-[#5C7360] leading-relaxed max-w-sm">
            Premium aloe-led skincare made for every skin type. Quietly
            effective, refreshingly honest.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                data-testid={`footer-social-${i}`}
                className="w-10 h-10 rounded-full bg-white border border-[#4CAF50]/20 flex items-center justify-center text-[#5C7360] hover:text-[#4CAF50] hover:border-[#4CAF50] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold mb-4">
            Shop
          </div>
          <ul className="space-y-2 text-sm text-[#1A2B1D]/70">
            <li><a href="#buy" className="hover:text-[#4CAF50]">Aloe Gel</a></li>
            <li><a href="#benefits" className="hover:text-[#4CAF50]">Benefits</a></li>
            <li><a href="#ingredients" className="hover:text-[#4CAF50]">Ingredients</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold mb-4">
            About
          </div>
          <ul className="space-y-2 text-sm text-[#1A2B1D]/70">
            <li><a href="#reviews" className="hover:text-[#4CAF50]">Reviews</a></li>
            <li><a href="#faq" className="hover:text-[#4CAF50]">FAQ</a></li>
            <li><a href="#" className="hover:text-[#4CAF50]">Contact</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold mb-4">
            Stay in the glow
          </div>
          <div className="flex bg-white rounded-full border border-[#4CAF50]/20 overflow-hidden">
            <input
              data-testid="footer-email-input"
              type="email"
              placeholder="you@email.com"
              className="flex-1 px-4 py-3 text-sm outline-none bg-transparent text-[#1A2B1D] placeholder:text-[#5C7360]"
            />
            <button
              data-testid="footer-subscribe-btn"
              className="px-5 bg-[#4CAF50] text-white text-sm font-medium hover:bg-[#3D8C40] transition-colors"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-[#1A2B1D]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#5C7360]">
          © {new Date().getFullYear()} LumaTrace. Quietly hydrating since today.
        </p>
        <div className="flex items-center gap-6 text-xs text-[#5C7360]">
          <a href="#" className="hover:text-[#4CAF50]">Privacy</a>
          <a href="#" className="hover:text-[#4CAF50]">Terms</a>
          <a href="#" className="hover:text-[#4CAF50]">Shipping</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
