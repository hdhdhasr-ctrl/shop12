import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Is it suitable for sensitive skin?",
    a: "Yes. The formula is fragrance-light and built around soothing actives like aloe vera and bifida ferment, making it gentle enough for sensitive and reactive skin.",
  },
  {
    q: "Can I use it daily?",
    a: "Absolutely. It's designed for daily morning and evening use — and even multiple times a day when your skin needs a refresh.",
  },
  {
    q: "Does it leave a sticky feeling?",
    a: "No. The lightweight gel absorbs in seconds, leaving skin soft and breathable, never tacky or greasy.",
  },
  {
    q: "Can it help with oily skin?",
    a: "Yes. It hydrates without adding heaviness, helps balance excess shine and refines the look of enlarged pores over time.",
  },
  {
    q: "Can it be used as a sleeping mask?",
    a: "Yes — simply apply a thicker layer as the last step of your nighttime routine and let it work overnight.",
  },
];

const FAQ = () => (
  <section
    id="faq"
    data-testid="faq-section"
    className="relative py-24 sm:py-32"
  >
    <div className="max-w-4xl mx-auto px-6 sm:px-12">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
          Good to Know
        </span>
        <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight text-[#1A2B1D]">
          Frequently asked questions
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <Accordion
          type="single"
          collapsible
          className="mt-14"
          data-testid="faq-accordion"
        >
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              data-testid={`faq-item-${i}`}
              className="border-b border-[#1A2B1D]/10 py-2"
            >
              <AccordionTrigger className="text-left font-[Cormorant_Garamond] text-xl sm:text-2xl text-[#1A2B1D] hover:no-underline hover:text-[#4CAF50] transition-colors py-6">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-[#5C7360] leading-relaxed pb-6 pr-8">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default FAQ;
