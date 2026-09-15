import { motion } from "framer-motion";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ArrowRight, Camera } from "lucide-react";
import { resolveImageUrl } from "../utils/imageUrl";

// lucide-react's current build doesn't ship brand icons, so this is a minimal inline glyph.
const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 16} height={props.size || 16} fill="none" stroke="currentColor" strokeWidth="1.8" className={props.className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

// Product images from server/uploads/products
const posts = [
  { id: 1, image: "/uploads/products/p1-1788157346042-a6ac1349.webp", likes: "1,245", caption: "Made with love 🤎" },
  { id: 2, image: "/uploads/products/p2-1788157435297-e2e6e886.webp", likes: "982", caption: "Self care, because you deserve it 🩷" },
  { id: 3, image: "/uploads/products/p3-1788157519910-ef01c363.webp", likes: "2,153", caption: "Sweet moments 🩷" },
  { id: 4, image: "/uploads/products/p4-1788156881943-1ec4e919.webp", likes: "1,879", caption: "Together, always 🩷" },
  { id: 5, image: "/uploads/products/p5-1788156996381-11ce8365.webp", likes: "1,534", caption: "Little things, big happiness 🩷" },
  { id: 6, image: "/uploads/products/p6-1788157133274-638e86f4.webp", likes: "1,067", caption: "Memories that last forever 🩷" },
];

export default function InstagramGallery() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 text-pink-500 text-xs tracking-[0.3em] uppercase font-body mb-3">
            <span className="w-8 h-px bg-pink-300" /> Moments Captured, Memories Shared <span className="w-8 h-px bg-pink-300" />
          </div>
          <InstagramIcon className="mx-auto text-pink-500 mb-2" size={22} strokeWidth={1.6} />
          <h2 className="font-display text-4xl md:text-5xl text-rosewood-900">Instagram Gallery</h2>
          <p className="text-rosewood-900/60 font-body mt-3 text-sm md:text-base">
            A glimpse of love, joy and cherished moments. Tag us @saharshagifts to get featured.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-pink-100 overflow-hidden bg-blush"
            >
              <div className="flex items-center gap-2 px-3 py-2">
                <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center">
                  <Camera size={11} className="text-pink-600" />
                </div>
                <span className="text-xs font-body font-medium text-rosewood-900">saharshagifts</span>
                <MoreHorizontal size={13} className="ml-auto text-rosewood-900/40" />
              </div>
              <div className="aspect-square bg-gradient-to-br from-blush-deep to-pink-100 overflow-hidden">
                <img 
                  src={resolveImageUrl(post.image)} 
                  alt={post.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-rosewood-900/60">
                <Heart size={14} />
                <MessageCircle size={14} />
                <Send size={14} />
                <Bookmark size={14} className="ml-auto" />
              </div>
              <div className="px-3 pb-3">
                <p className="text-xs font-body text-rosewood-900"><span className="font-medium">{post.likes} likes</span></p>
                <p className="text-xs font-body text-rosewood-900/60 mt-0.5">{post.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-pink-600 text-white px-7 py-3 rounded-full font-body text-sm tracking-wide hover:bg-pink-700 transition-colors group"
          >
            <InstagramIcon size={16} />
            View All on Instagram
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
