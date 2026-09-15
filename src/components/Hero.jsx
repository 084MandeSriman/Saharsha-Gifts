import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { useHeroSlides } from "../hooks/useCatalogue";
import GiftArt from "./GiftArt";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const { heroSlides } = useHeroSlides();

  useEffect(() => {
    if (heroSlides.length === 0) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, [heroSlides.length]);

  if (heroSlides.length === 0) {
    // Keeps the exact same section height while data loads, so layout never jumps
    return <section className="relative bg-blush min-h-[80vh] md:min-h-[86vh]" />;
  }

  const slide = heroSlides[index % heroSlides.length];

  return (
    <section className="relative overflow-hidden bg-blush min-h-[80vh] md:min-h-[86vh] flex items-center">
      {/* soft ambient blobs, light & airy instead of a dark backdrop */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-pink-200/40 blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-blush-deep blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center relative z-10 w-full py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-pink-600 text-xs tracking-[0.3em] uppercase font-body">{slide.eyebrow}</span>
            <h1 className="font-display text-5xl md:text-6xl text-rosewood-900 mt-4 leading-[1.1] whitespace-pre-line">
              {slide.title}
            </h1>
            <p className="text-rosewood-900/60 font-body mt-5 max-w-md text-base md:text-lg">{slide.subtitle}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link
                to={slide.link}
                className="inline-flex items-center gap-2 bg-pink-600 text-white px-7 py-3.5 rounded-full font-body text-sm tracking-wide hover:bg-pink-700 transition-colors group"
              >
                {slide.cta}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-pink-300 text-pink-700 px-7 py-3.5 rounded-full font-body text-sm tracking-wide hover:bg-pink-50 transition-colors"
              >
                Explore Collections
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id + "-art"}
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 6 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center animate-float"
          >
            <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-pink-300/20 blur-2xl" />
            <GiftArt type={slide.type} theme={slide.theme} className="w-72 h-72 md:w-[26rem] md:h-[26rem] drop-shadow-2xl" />
            <Heart size={22} className="absolute top-6 right-10 fill-pink-400 text-pink-400 animate-heartbeat" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-pink-500" : "w-1.5 bg-pink-200"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
