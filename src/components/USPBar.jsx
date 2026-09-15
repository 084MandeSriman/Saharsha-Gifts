import { motion } from "framer-motion";
import { Award, Truck, PenLine, ShieldCheck, Headphones } from "lucide-react";

const items = [
  { icon: Award, title: "Unique & Premium", desc: "Curated with love" },
  { icon: Truck, title: "Fast & Reliable Delivery", desc: "On time, every time" },
  { icon: PenLine, title: "Personalized Just For You", desc: "Make it truly yours" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "100% safe & secure" },
  { icon: Headphones, title: "Happy Customer Support", desc: "We're here to help" },
];

export default function USPBar() {
  return (
    <section className="bg-white border-y border-pink-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 grid grid-cols-2 md:grid-cols-5 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-3 text-center md:text-left"
          >
            <item.icon className="text-pink-500 shrink-0" size={24} strokeWidth={1.6} />
            <div>
              <h4 className="font-body text-sm text-rosewood-900 font-medium">{item.title}</h4>
              <p className="text-xs text-rosewood-900/55 font-body hidden md:block">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
