import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import GiftArt from "./GiftArt";
import { useCart } from "../context/CartContext";
import { resolveImageUrl } from "../utils/imageUrl";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      className="group relative"
    >
      <div className="relative rounded-2xl bg-white overflow-hidden border border-pink-100 card-shine shadow-sm hover:shadow-pink transition-shadow duration-500">
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-10 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full font-body ${
              product.badge === "Sale"
                ? "bg-rosewood-700 text-blush"
                : product.badge === "New"
                ? "bg-pink-600 text-white"
                : product.badge === "Personalized"
                ? "bg-rosewood-900 text-blush"
                : "bg-gold-500 text-rosewood-900"
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-blush/80 backdrop-blur flex items-center justify-center hover:bg-blush transition-colors"
        >
          <Heart size={15} className={wishlisted ? "fill-rosewood-700 text-rosewood-700" : "text-rosewood-900"} />
        </button>

        <Link to={`/product/${product.id}`}>
          <div className="aspect-square flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_30%,rgba(249,99,158,0.14),transparent_65%)]">
            {product.image ? (
              <img
                src={resolveImageUrl(product.image)}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6">
                <GiftArt
                  type={product.categoryType || "giftbox"}
                  theme={product.theme}
                  className="w-full h-full max-h-44 group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-700 ease-out drop-shadow-md"
                />
              </div>
            )}
          </div>
        </Link>

        <div className="p-4 pt-1">
          <p className="text-[11px] uppercase tracking-wider text-pink-600/80 font-body mb-1">{product.gemstone}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-display text-lg text-rosewood-900 leading-snug hover:text-pink-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center gap-1 mt-1 mb-2">
            <Star size={12} className="fill-pink-500 text-pink-500" />
            <span className="text-xs text-rosewood-900/70 font-body">
              {product.rating} ({product.reviews})
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display text-xl text-rosewood-900">₹{product.price.toLocaleString("en-IN")}</span>
            <span className="text-xs text-rosewood-900/40 line-through font-body">₹{product.mrp.toLocaleString("en-IN")}</span>
            <span className="text-xs text-pink-600 font-body">{discount}% off</span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-rosewood-900 text-blush text-sm tracking-wide hover:bg-pink-600 transition-colors duration-300 font-body"
          >
            <ShoppingBag size={15} />
            Add to Bag
          </button>
        </div>
      </div>
    </motion.div>
  );
}
