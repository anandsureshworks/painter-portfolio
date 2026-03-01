"use client";

import { useEffect, useState } from "react";
import PaintingCard from "@/components/PaintingCard";

interface Painting {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  likes: number;
}

export default function GalleryPage() {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [active, setActive] = useState("all");

  useEffect(() => {
    fetch("/api/paintings")
      .then((r) => r.json())
      .then((data: Painting[]) => {
        setPaintings(data);
        const cats = Array.from(new Set(data.map((p) => p.category)));
        setCategories(cats);
      });
  }, []);

  const filtered = active === "all" ? paintings : paintings.filter((p) => p.category === active);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Gallery</h1>
      <p className="text-gray-600 mb-8">Browse the full collection of original paintings.</p>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActive("all")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            active === "all"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
              active === cat
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <PaintingCard key={p.id} {...p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 py-12">No paintings found.</p>
      )}
    </div>
  );
}
