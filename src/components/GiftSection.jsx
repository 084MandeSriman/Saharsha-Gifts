import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Gift, ArrowRight, Heart } from "lucide-react";
import ProductCard from "./ProductCard";

export default function GiftSection({ eyebrow, title, subtitle, products, ctaText, ctaLink, features, tint = "blush" }) {
  const bg = tint === "white" ? "bg-white" : "bg-blush";

  return (
    <section className={`${bg} py-16 md:py-20`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 text-pink-500 text-xs tracking-[0.3em] uppercase font-body mb-3">
            <span className="w-8 h-px bg-pink-300" />
            {eyebrow}
            <span className="w-8 h-px bg-pink-300" />
          </div>
          <Gift className="mx-auto text-pink-500 mb-2" size={22} strokeWidth={1.6} />
          <h2 className="font-display text-4xl md:text-5xl text-rosewood-900">{title}</h2>
          {subtitle && <p className="text-rosewood-900/60 font-body mt-3 max-w-lg mx-auto text-sm md:text-base">{subtitle}</p>}
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="w-10 h-px bg-pink-200" />
            <Heart size={12} className="fill-pink-500 text-pink-500" />
            <span className="w-10 h-px bg-pink-200" />
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {ctaLink && (
          <div className="flex justify-center mt-10">
            <Link
              to={ctaLink}
              className="inline-flex items-center gap-2 bg-pink-600 text-white px-7 py-3 rounded-full font-body text-sm tracking-wide hover:bg-pink-700 transition-colors group"
            >
              {ctaText}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}

        {features && (
          <div className="mt-12 pt-8 border-t border-pink-100 grid grid-cols-2 md:grid-cols-5 gap-6">
            {features.map((f) => (
              <div key={f.title} className="flex flex-col items-center text-center gap-1.5">
                <f.icon size={20} className="text-pink-500" strokeWidth={1.6} />
                <p className="text-sm font-body text-rosewood-900 font-medium">{f.title}</p>
                <p className="text-xs font-body text-rosewood-900/50">{f.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
