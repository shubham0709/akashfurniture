"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

import { Reveal, SectionHeading } from "@/components/Primitives";

type ProductImagesProps = {
  images: string[];
};

export default function ProductImages({ images }: ProductImagesProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <section id="product-images" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Product Showcase"
          description="A visual look at our craftsmanship and product quality across categories."
        />

        {/* GRID */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {images.map((img, index) => (
            <Reveal key={index} delay={index * 0.03}>
              <div
                onClick={() => setActiveImage(img)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-[#C9973A]/20 bg-[#FAF6F0] shadow-[0_12px_30px_-20px_rgba(74,44,10,0.45)]"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={img}
                    alt={`Product ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute -top-10 right-0 text-white"
            >
              <X size={28} />
            </button>

            <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl bg-black">
              <Image
                src={activeImage}
                alt="Expanded product"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
