"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { PlaceholderText, Reveal } from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type HeroProps = {
  hero: CompanyProfileData["hero"];
  companyName: string;
  kpis: CompanyProfileData["kpis"];
};

const INTERVAL_MS = 5000;

export default function Hero({ hero, companyName, kpis }: HeroProps) {
  const images = useMemo(() => hero.backgroundImages, [hero.backgroundImages]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [images.length]);

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section id="home" className="relative scroll-mt-24">
      <div className="relative min-h-[92vh] overflow-hidden">
        {images.map((image, index) => (
          <motion.div
            key={image.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: activeIndex === index ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
            aria-hidden={activeIndex !== index}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/55" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-4 py-24 md:px-6">
          <div className="max-w-3xl text-[#FAF6F0]">
            <Reveal>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#C9973A]">
                Official Company Profile
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="font-heading text-4xl font-semibold leading-tight md:text-6xl">
                <PlaceholderText value={hero.headline || companyName} />
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-xl text-[#FAF6F0] md:text-2xl">{hero.subheadline}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF6F0]/90 md:text-lg">
                {hero.description}
              </p>
            </Reveal>

            <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-4">
              <Link
                href={hero.primaryCta.href}
                className="rounded-full bg-[#C9973A] px-6 py-3 text-sm font-semibold text-[#1A1A1A] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#d7aa52]"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="rounded-full border border-[#FAF6F0]/70 px-6 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/10"
              >
                {hero.secondaryCta.label}
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 mx-auto flex max-w-7xl justify-between px-4 md:px-6">
          <div className="hidden gap-2 md:flex" aria-label="Hero slider controls">
            <button
              type="button"
              onClick={showPrev}
              className="rounded-full border border-white/60 bg-black/30 p-2 text-white transition-colors hover:bg-black/55"
              aria-label="Show previous hero image"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={showNext}
              className="rounded-full border border-white/60 bg-black/30 p-2 text-white transition-colors hover:bg-black/55"
              aria-label="Show next hero image"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="ml-auto flex items-center gap-2" aria-label="Hero slide indicators">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View hero slide ${index + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  activeIndex === index ? "w-8 bg-[#C9973A]" : "bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#FAF6F0] py-10">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-3 lg:grid-cols-5 md:px-6">
          {kpis.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.06}>
              <article className="h-full rounded-2xl bg-white p-5 shadow-[0_8px_28px_-18px_rgba(74,44,10,0.55)]">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B6B6B]">{item.label}</p>
                <p className="mt-2 font-heading text-2xl text-[#4A2C0A]">
                  <PlaceholderText value={item.value} />
                  <span className="ml-1 text-base font-medium text-[#6B6B6B]">{item.suffix}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#6B6B6B]">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
