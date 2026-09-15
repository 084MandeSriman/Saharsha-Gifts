import { Helmet } from "react-helmet-async";
import { Sparkles, Gift as GiftIcon, Truck, ShieldCheck, Headphones, Award, Heart, Camera, CalendarClock, PenLine, Tag } from "lucide-react";
import Hero from "../components/Hero";
import USPBar from "../components/USPBar";
import CategoryShowcase from "../components/CategoryShowcase";
import GiftSection from "../components/GiftSection";
import InstagramGallery from "../components/InstagramGallery";
import SeasonalCollections from "../components/SeasonalCollections";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import { useProducts } from "../hooks/useCatalogue";

export default function Home() {
  const { products: newArrivals } = useProducts({ badge: "New", limit: 6 });
  const { products: personalized } = useProducts({ badge: "Personalized", limit: 6 });
  const { products: bestsellers } = useProducts({ badge: "Bestseller", limit: 6 });
  const { products: hampers } = useProducts({ category: "hampers", limit: 6 });

  return (
    <div>
      <Helmet>
        <title>Saharsha Gifts — Personalized & Curated Gifts for Every Occasion</title>
        <meta name="description" content="Shop thoughtful, personalized gifts at Saharsha Gifts — photo lamps, engraved frames, curated hampers, mugs and more, with fast delivery across India." />
        <link rel="canonical" href="/" />
        <meta property="og:title" content="Saharsha Gifts — Gifts That Speak From Heart" />
        <meta property="og:description" content="Thoughtful, personalized gifts for every occasion." />
        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />
      <USPBar />
      <CategoryShowcase />

      {newArrivals.length > 0 && (
        <GiftSection
          eyebrow="Fresh Finds, Just For You"
          title="New Arrivals"
          subtitle="Discover our latest collection of thoughtful gifts designed to make every moment special."
          products={newArrivals}
          ctaText="View All New Arrivals"
          ctaLink="/shop"
          tint="blush"
          features={[
            { icon: Sparkles, title: "Trendy & Unique", desc: "Handpicked with love" },
            { icon: GiftIcon, title: "Perfect for Gifting", desc: "For every occasion" },
            { icon: Truck, title: "Fast Delivery", desc: "On time, every time" },
            { icon: ShieldCheck, title: "Quality Assured", desc: "Premium & trusted" },
            { icon: Headphones, title: "Customer Support", desc: "We're here for you" },
          ]}
        />
      )}

      {personalized.length > 0 && (
        <GiftSection
          eyebrow="Made Just For Them"
          title="Personalized Gifts"
          subtitle="Add a personal touch to your gifts and make every moment truly unforgettable."
          products={personalized}
          ctaText="View All Personalized Gifts"
          ctaLink="/shop"
          tint="white"
          features={[
            { icon: Heart, title: "Made Just for You", desc: "Customized with love" },
            { icon: GiftIcon, title: "Perfect for Every Occasion", desc: "Make moments special" },
            { icon: PenLine, title: "Your Ideas, Our Creation", desc: "We personalize it all" },
            { icon: ShieldCheck, title: "Premium Quality", desc: "Crafted with care" },
            { icon: Headphones, title: "Customer Support", desc: "We're here to help" },
          ]}
        />
      )}

      {bestsellers.length > 0 && (
        <GiftSection
          eyebrow="Loved By Many, Chosen By You"
          title="Best Sellers"
          subtitle="Our most loved gifts that bring smiles and create unforgettable memories."
          products={bestsellers}
          ctaText="View All Best Sellers"
          ctaLink="/shop"
          tint="blush"
          features={[
            { icon: Award, title: "Top Rated Products", desc: "Loved by thousands" },
            { icon: Heart, title: "Trusted & Loved", desc: "Quality you can trust" },
            { icon: Truck, title: "Fast & Reliable Delivery", desc: "On time, every time" },
            { icon: ShieldCheck, title: "Secure Payments", desc: "100% safe & secure" },
            { icon: Headphones, title: "Happy Customer Support", desc: "We're here to help" },
          ]}
        />
      )}

      {hampers.length > 0 && (
        <GiftSection
          eyebrow="Thoughtful Hampers, Heartfelt Surprises"
          title="Gift Hampers"
          subtitle="Beautifully curated hampers for every occasion, packed with love and happiness."
          products={hampers}
          ctaText="View All Gift Hampers"
          ctaLink="/shop/hampers"
          tint="white"
          features={[
            { icon: Heart, title: "Curated with Love", desc: "Handpicked gifts for every occasion" },
            { icon: Truck, title: "Nationwide Delivery", desc: "Fast & reliable delivery across India" },
            { icon: Tag, title: "Customizable Hampers", desc: "Personalize your hamper the way you want" },
            { icon: ShieldCheck, title: "Secure Packaging", desc: "Carefully packed to reach you safely" },
            { icon: Headphones, title: "Customer Support", desc: "We're here to help you always" },
          ]}
        />
      )}

      <InstagramGallery />
      <SeasonalCollections />
      <Testimonials />
      <Newsletter />
    </div>
  );
}
