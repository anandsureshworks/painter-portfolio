import Link from "next/link";
import PaintingCard from "@/components/PaintingCard";
import { getPaintings } from "@/lib/paintings";

export default function Home() {
  const paintings = getPaintings();
  const featured = paintings.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Original Paintings
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
            Each piece captures a moment, a feeling, a story told through color and texture.
            Browse the collection and find a painting that speaks to you.
          </p>
          <Link
            href="/gallery"
            className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            View Gallery
          </Link>
        </div>
      </section>

      {/* Featured paintings */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">Featured Works</h2>
          <Link href="/gallery" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <PaintingCard key={p.id} {...p} />
          ))}
        </div>
      </section>
    </div>
  );
}
