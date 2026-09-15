import { Link } from "react-router-dom";
import { Gift, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-32 text-center">
      <Gift className="mx-auto text-gold-500 mb-5 animate-float" size={48} strokeWidth={1.2} />
      <h1 className="font-display text-5xl text-rosewood-900 mb-3">404</h1>
      <p className="text-rosewood-900/60 font-body mb-8">This gift seems to have slipped off the shelf.</p>
      <Link to="/" className="inline-flex items-center gap-2 bg-rosewood-900 text-blush px-7 py-3 rounded-full font-body text-sm hover:bg-gold-600 hover:text-rosewood-950 transition-colors">
        Back to Home <ArrowRight size={16} />
      </Link>
    </div>
  );
}
