const items = [
  "Dermatologist Tested",
  "Cruelty Free",
  "Vegan Formula",
  "Paraben Free",
  "Fast Absorbing",
  "Non-Sticky",
  "All Skin Types",
  "Lightweight Hydration",
];

const Marquee = () => (
  <div
    data-testid="trust-marquee"
    className="relative border-y border-[#4CAF50]/10 bg-white/40 backdrop-blur overflow-hidden"
  >
    <div className="py-5 flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
      {[...items, ...items].map((it, i) => (
        <div
          key={i}
          className="flex items-center gap-3 px-8 text-xs uppercase tracking-[0.25em] text-[#5C7360]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50]" />
          {it}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
