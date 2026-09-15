import { motion } from "framer-motion";
import { Gift, Heart, Leaf, Users } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Newsletter from "../components/Newsletter";
import GiftArt from "../components/GiftArt";

const values = [
  { icon: Heart, title: "Made With Love", desc: "Every gift is packed and personalized by hand before it reaches you." },
  { icon: Leaf, title: "Responsibly Sourced", desc: "We work with certified makers and eco-conscious packaging wherever we can." },
  { icon: Users, title: "Family First", desc: "Founded by two sisters, Saharsha remains a small, family-run team at heart." },
  { icon: Gift, title: "Thoughtful Over Trendy", desc: "We'd rather curate 200 gifts beautifully than stock 5,000 forgettably." },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-rosewood-fade bg-rosewood-900 overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-pink-200 text-xs tracking-[0.4em] uppercase font-body"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-6xl text-blush mt-4 leading-tight"
          >
            Gifts that carry a story worth telling
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-blush/65 font-body mt-5 max-w-xl mx-auto"
          >
            Saharsha Gifts began in 2019 as a small personalized-gifting studio in Bengaluru. Today,
            we curate and craft thoughtful gifts for birthdays, anniversaries, festivals, and every
            "just because" moment in between. (Illustrative brand story for this demo site.)
          </motion.p>
        </div>
      </section>

      {/* Story with gift art */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="text-pink-600 text-xs tracking-[0.35em] uppercase font-body">From Bengaluru, With Love</span>
          <h2 className="font-display text-3xl md:text-4xl text-rosewood-900 mt-4 leading-tight">
            Where every gift is made personal
          </h2>
          <p className="text-rosewood-900/65 font-body mt-5 leading-relaxed">
            Our founders started with a single worktable and a simple belief: a gift means more when
            it's made for someone specific, not just anyone. Today, our small studio handles everything
            from photo LED lamps to engraved wood frames and curated hampers — each one checked by hand
            before it ships.
          </p>
          <p className="text-rosewood-900/65 font-body mt-4 leading-relaxed">
            We believe gifting should feel personal, not transactional. That's why we design our
            collections around real moments — an anniversary, a housewarming, a "thinking of you" —
            rather than just trends.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center bg-blush-deep rounded-3xl border border-pink-100 p-14"
        >
          <GiftArt type="dome" theme="rose" className="w-full max-w-sm animate-float" />
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-blush-deep py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionHeading eyebrow="What We Stand For" title="Our Values" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl border border-pink-100 p-6 text-center hover:shadow-pink transition-shadow"
              >
                <v.icon className="mx-auto text-pink-500 mb-3" size={28} strokeWidth={1.4} />
                <h3 className="font-display text-lg text-rosewood-900 mb-1.5">{v.title}</h3>
                <p className="text-xs text-rosewood-900/60 font-body leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
