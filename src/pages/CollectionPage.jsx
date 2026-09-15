import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CollectionAPI } from "../api/services";
import { useCollections } from "../hooks/useCatalogue";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";

export default function CollectionPage() {
  const { slug } = useParams();
  const { collections } = useCollections();
  const [products, setProducts] = useState(null);

  const collection = collections.find((c) => c.slug === slug);

  useEffect(() => {
    setProducts(null);
    CollectionAPI.products(slug).then((res) => setProducts(res.data));
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-14">
      <Helmet>
        <title>{collection ? `${collection.name} — Saharsha Gifts` : "Collection — Saharsha Gifts"}</title>
      </Helmet>
      <SectionHeading
        eyebrow="Seasonal Collection"
        title={collection?.name || "Collection"}
        subtitle={collection?.description}
      />

      {products === null ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[...Array(8)].map((_, i) => <div key={i} className="aspect-[3/4] rounded-2xl bg-blush-deep animate-pulse" />)}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-rosewood-900 mb-2">No products in this collection yet</p>
          <Link to="/shop" className="text-pink-600 underline font-body text-sm">Browse all gifts</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
