import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Gift, Heart, ArrowRight } from "lucide-react";
import { useCollections } from "../hooks/useCatalogue";
import GiftArt from "./GiftArt";

export default function SeasonalCollections() {
  const { collections } = useCollections();
  if (collections.length === 0) return null;

  return (
    <section className="bg-blush-deep py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 text-pink-500 text-xs tracking-[0.3em] uppercase font-body mb-3">
            <span className="w-8 h-px bg-pink-300" /> Celebrate Every Season, Every Reason <span className="w-8 h-px bg-pink-300" />
          </div>
          <Gift className="mx-auto text-pink-500 mb-2" size={22} strokeWidth={1.6} />
          <h2 className="font-display text-4xl md:text-5xl text-rosewood-900">Seasonal Collections</h2>
          <p className="text-rosewood-900/60 font-body mt-3 text-sm md:text-base">
            Curated gifts for every season and celebration.
          </p>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="w-10 h-px bg-pink-300" />
            <Heart size={12} className="fill-pink-500 text-pink-500" />
            <span className="w-10 h-px bg-pink-300" />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {collections.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link to={`/collections/${c.slug}`} className="group block rounded-2xl bg-white border border-pink-100 overflow-hidden hover:shadow-pink transition-shadow">
                <div className="relative aspect-square bg-gradient-to-br from-blush-deep to-pink-100 flex items-center justify-center p-6">
                  {c.tagLabel && (
                    <span className="absolute top-2 left-2 bg-rosewood-900 text-blush text-[9px] uppercase tracking-wide px-2 py-0.5 rounded-full font-body">
                      {c.tagLabel}
                    </span>
                  )}
                  <Heart size={14} className="absolute top-2 right-2 text-rosewood-900/30" />
                  <GiftArt type={c.artType} theme={c.theme} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center border border-pink-100">
                    <GiftArt type={c.artType} theme="festive" className="w-5 h-5" animated={false} />
                  </div>
                </div>
                <div className="pt-6 pb-4 px-3 text-center">
                  <h3 className="font-display text-sm md:text-base text-rosewood-900">{c.name}</h3>
                  <p className="text-[11px] text-rosewood-900/50 font-body mt-1 line-clamp-2">{c.description}</p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-pink-600 font-body mt-2">
                    Explore Now <ArrowRight size={11} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-rosewood-900 text-white px-7 py-3 rounded-full font-body text-sm tracking-wide hover:bg-rosewood-800 transition-colors group"
          >
            <Gift size={16} />
            View All Seasonal Collections
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
