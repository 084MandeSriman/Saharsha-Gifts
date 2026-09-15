import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCategories } from "../hooks/useCatalogue";
import { resolveImageUrl } from "../utils/imageUrl";
import GiftArt from "./GiftArt";
import SectionHeading from "./SectionHeading";

// Theme (color/finish) used to render each category's art preview
const themeForCategory = {
  mugs: "rose",
  frames: "wood",
  cushions: "floral",
  lamps: "gold",
  hampers: "festive",
  decor: "blush",
  accessories: "classic",
};

export default function CategoryShowcase() {
  const { categories } = useCategories();
  const visibleCategories = categories.slice(0, 6); // show only 6 cards, matching design

  return (
    <section className="max-w-[1500px] mx-auto px-4 md:px-8 xl:px-10 py-16 md:py-20 bg-[#f9eef0]">
      <SectionHeading
        eyebrow="Shop by Category"
        title="Find the perfect gift"
        subtitle="From personalized keepsakes to curated hampers — explore our gifting edits."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5 md:gap-7 mt-10 md:mt-14">
        {visibleCategories.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group"
          >
            <Link
              to={`/shop/${c.id}`}
              className="flex h-full flex-col overflow-hidden rounded-[32px] bg-transparent transition-all duration-500 hover:-translate-y-1"
            >
              {/* Arch image */}
              <div className="relative">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-gradient-to-br from-[#f9dfe5] via-[#f8e7e8] to-[#f3c4cf] shadow-[0_12px_24px_rgba(188,118,136,0.08)]">
                  <div className="absolute inset-0 bg-noise opacity-30" />
                  {c.image_url ? (
                    <img
                      src={resolveImageUrl(c.image_url)}
                      alt={c.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 transition-transform duration-700 group-hover:scale-105">
                      <GiftArt
                        type={c.type}
                        theme={themeForCategory[c.id]}
                        className="w-full h-full drop-shadow-lg"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Icon badge — sits centered on the seam between the arch and the text card */}
              <div className="relative flex justify-center -mt-[2.05rem] z-10">
                <div className="flex items-center justify-center w-[4.1rem] h-[4.1rem] rounded-full bg-white shadow-[0_8px_20px_rgba(190,120,140,0.14)] border border-[#f0d2d9]">
                  <div className="flex items-center justify-center w-[3.25rem] h-[3.25rem] rounded-full bg-[#fdf4f6] text-[#ea6ea3]">
                    <GiftArt type={c.type} theme="festive" className="w-7 h-7" animated={false} />
                  </div>
                </div>
              </div>

              {/* Text panel — centered, matches reference image typography */}
              <div className="flex-1 flex flex-col items-center text-center bg-[#fdf7f8] rounded-b-[32px] pt-3 pb-7 px-5">
                <h3
                  className="font-sans text-[1.2rem] md:text-[1.3rem] font-semibold leading-snug text-[#3a2a2f] tracking-[-0.01em]"
                >
                  {c.name}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-[1.55] text-[#3a2a2f]/60 font-body max-w-[13rem]">
                  {c.tagline}
                </p>
                <span className="mt-4 block w-8 h-[2px] rounded-full bg-[#e78ca6]" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}