import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPainting, getPaintings } from "@/lib/paintings";
import LikeButton from "@/components/LikeButton";

export function generateStaticParams() {
  return getPaintings().map((p) => ({ id: p.id }));
}

export default function PaintingDetail({ params }: { params: { id: string } }) {
  const painting = getPainting(params.id);
  if (!painting) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/gallery" className="text-sm text-gray-500 hover:text-gray-700 transition-colors mb-6 inline-block">
        &larr; Back to Gallery
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={painting.image}
            alt={painting.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">{painting.category}</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{painting.title}</h1>
          <p className="text-gray-600 leading-relaxed mb-6">{painting.description}</p>
          <LikeButton paintingId={painting.id} initialLikes={painting.likes} />

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Interested in this painting?{" "}
              <Link href={`/contact?painting=${encodeURIComponent(painting.title)}`} className="text-gray-900 underline hover:text-gray-600">
                Get in touch
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
