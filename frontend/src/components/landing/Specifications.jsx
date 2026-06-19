import Reveal from "./Reveal";
import { Table, TableBody, TableCell, TableRow } from "../ui/table";

const specs = [
  { k: "Brand", v: "LumaTrace" },
  { k: "Product Type", v: "Aloe Vera Moisturizing Gel" },
  { k: "Net Weight", v: "300g" },
  { k: "Skin Type", v: "All Skin Types" },
  { k: "Shelf Life", v: "3 Years" },
];

const Specifications = () => (
  <section
    data-testid="specifications-section"
    className="relative py-24 sm:py-32 bg-[#F4F8F2]"
  >
    <div className="max-w-5xl mx-auto px-6 sm:px-12">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4CAF50]">
          The Details
        </span>
        <h2 className="mt-4 font-[Cormorant_Garamond] text-4xl sm:text-5xl font-light tracking-tight text-[#1A2B1D]">
          Product Specifications
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-12 bg-white/70 backdrop-blur-xl border border-white/60 rounded-2xl overflow-hidden">
          <Table data-testid="specs-table">
            <TableBody>
              {specs.map((s) => (
                <TableRow
                  key={s.k}
                  className="border-b border-[#1A2B1D]/8 last:border-0 hover:bg-[#4CAF50]/5"
                >
                  <TableCell className="py-6 px-6 sm:px-10 text-xs uppercase tracking-[0.2em] text-[#5C7360] font-semibold w-1/2">
                    {s.k}
                  </TableCell>
                  <TableCell className="py-6 px-6 sm:px-10 font-[Cormorant_Garamond] text-xl text-[#1A2B1D]">
                    {s.v}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Specifications;
