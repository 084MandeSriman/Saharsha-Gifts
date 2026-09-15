import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useTestimonials } from "../hooks/useCatalogue";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const { testimonials } = useTestimonials();
  return (
    <section className="bg-rosewood-900 relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <SectionHeading
          eyebrow="Words From Our Family"
          title="Loved across India"
          subtitle="Real (illustrative) stories from customers who trusted Saharsha for their milestone moments."
          dark
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-blush/[0.05] border border-gold-300/20 rounded-2xl p-6 backdrop-blur-sm hover:bg-blush/[0.08] transition-colors"
            >
              <Quote className="text-gold-400/50 mb-3" size={26} />
              <p className="text-blush/75 font-body text-sm leading-relaxed mb-5">{t.text}</p>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} size={13} className={s < t.rating ? "fill-gold-400 text-gold-400" : "text-blush/20"} />
                ))}
              </div>
              <p className="font-display text-lg text-blush">{t.name}</p>
              <p className="text-xs text-gold-300/70 font-body">{t.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
