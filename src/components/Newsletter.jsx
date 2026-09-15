import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2 } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
    window.setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section className="max-w-5xl mx-auto px-6 md:px-10 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative rounded-[2rem] bg-rose-gradient p-[1.5px] shadow-pink"
      >
        <div className="rounded-[2rem] bg-blush-deep px-6 py-12 md:px-16 md:py-16 text-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold-300/20 blur-2xl" />
          <Mail className="mx-auto text-gold-600 mb-4" size={30} strokeWidth={1.4} />
          <h3 className="font-display text-3xl md:text-4xl text-rosewood-900">Join the Saharsha Circle</h3>
          <p className="text-rosewood-900/60 font-body mt-3 max-w-md mx-auto text-sm md:text-base">
            Be first to know about new collections, festive edits and members-only previews.
          </p>

          <form onSubmit={onSubmit} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 rounded-full border border-gold-300/60 bg-blush outline-none focus:border-gold-500 font-body text-sm text-rosewood-900 placeholder:text-rosewood-900/40"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rosewood-900 text-blush font-body text-sm hover:bg-gold-600 hover:text-rosewood-950 transition-colors"
            >
              {submitted ? <CheckCircle2 size={16} /> : <Send size={15} />}
              {submitted ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
