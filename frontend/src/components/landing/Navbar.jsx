import { useEffect, useState } from "react";
import { Leaf, Menu, X } from "lucide-react";

const links = [
  { label: "Benefits", href: "#benefits" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "How to Use", href: "#how-to-use" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl border-b border-[#4CAF50]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 h-20 flex items-center justify-between">
        <a
          href="#top"
          data-testid="logo-link"
          className="flex items-center gap-2 group"
        >
          <span className="w-9 h-9 rounded-full bg-[#4CAF50]/10 flex items-center justify-center group-hover:bg-[#4CAF50]/20 transition-colors">
            <Leaf className="w-4 h-4 text-[#4CAF50]" />
          </span>
          <span className="font-[Cormorant_Garamond] text-2xl tracking-tight text-[#1A2B1D]">
            LumaTrace
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className="text-sm text-[#1A2B1D]/70 hover:text-[#4CAF50] transition-colors tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#buy"
          data-testid="navbar-shop-btn"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A2B1D] text-white text-sm font-medium hover:bg-[#4CAF50] transition-colors"
        >
          Shop Now
        </a>

        <button
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/70 backdrop-blur border border-[#4CAF50]/20"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#4CAF50]/10"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="text-base text-[#1A2B1D]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#buy"
              onClick={() => setOpen(false)}
              data-testid="mobile-shop-btn"
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#4CAF50] text-white"
            >
              Shop Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
