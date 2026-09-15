import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center", dark = false }) {
  const alignClass = align === "left" ? "items-start text-left" : "items-center text-center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`flex flex-col ${alignClass} mb-10 md:mb-14`}
    >
      {eyebrow && (
        <span className={`text-xs tracking-[0.35em] uppercase font-body mb-3 ${dark ? "text-pink-200" : "text-pink-600"}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl md:text-5xl leading-tight ${dark ? "text-blush" : "text-rosewood-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-xl font-body text-sm md:text-base ${dark ? "text-blush/60" : "text-rosewood-900/60"}`}>
          {subtitle}
        </p>
      )}
      <div className="divider-heart mt-5">
        <Heart size={12} className={dark ? "fill-pink-300 text-pink-300" : "fill-pink-500 text-pink-500"} />
      </div>
    </motion.div>
  );
}
