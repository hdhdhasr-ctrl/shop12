import Reveal from "./Reveal";

const TEXTURE =
  "https://images.pexels.com/photos/18739319/pexels-photo-18739319.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=900";

const ingredients = [
  {
    name: "Aloe Vera Extract",
    role: "Hydrate & Soothe",
    text: "The heart of the formula. Calms irritation while delivering an immediate flush of moisture and nutrients.",
  },
  {
    name: "Sodium Hyaluronate",
    role: "Plump & Bind",
    text: "A low-weight hyaluronic acid that holds up to 1,000× its weight in water for visibly plumper, dewier skin.",
  },
  {
    name: "Betaine",
    role: "Smooth & Soften",
    text: "A natural humectant from sugar beets that locks in hydration and leaves skin silky and conditioned.",
  },
  {
    name: "Bifida Ferment",
    role: "Strengthen & Restore",
    text: "A probiotic-derived ferment that reinforces the skin barrier, helping skin look refreshed and resilient.",
  },
];

const Ingredients = () => (
  <section
    id="ingredients"
    data-testid="ingredients-section"
    className="relative py-24 sm:py-32"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
            Inside the Bottle
          </span>
          <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight leading-tight text-[#1A2B1D]">
            Clean. Considered.
            <br />
            <em className="text-[#4CAF50]">Powerful.</em>
          </h2>
          <p className="mt-6 text-base text-[#5C7360] leading-relaxed max-w-md">
            Four hero actives, working in quiet harmony to hydrate, calm and
            restore. Nothing extra. Nothing unnecessary.
          </p>

          <div className="mt-10 rounded-3xl overflow-hidden aspect-[4/5] max-w-sm">
            <img
              src={TEXTURE}
              alt="Aloe vera gel and leaves"
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-5">
          {ingredients.map((ing, i) => (
            <Reveal key={ing.name} delay={i * 0.08}>
              <div
                data-testid={`ingredient-${i}`}
                className="group relative bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl p-8 transition-all hover:border-[#4CAF50]/30 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-12px_rgba(76,175,80,0.2)]"
              >
                <div className="flex items-baseline justify-between gap-6 mb-3">
                  <h3 className="font-[Cormorant_Garamond] text-3xl text-[#1A2B1D]">
                    {ing.name}
                  </h3>
                  <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-[#4CAF50] font-semibold">
                    {ing.role}
                  </span>
                </div>
                <p className="text-base text-[#5C7360] leading-relaxed">
                  {ing.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Ingredients;
