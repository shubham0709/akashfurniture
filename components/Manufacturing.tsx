"use client";

import { Gauge, Hammer } from "lucide-react";

import { PlaceholderText, Reveal, SectionHeading } from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type ManufacturingProps = {
  manufacturing: CompanyProfileData["manufacturing"];
};

const highlights = [
  { label: "Capacity", key: "capacity", icon: Gauge },
  { label: "Materials", key: "materials", icon: Hammer },
] as const;

export default function Manufacturing({ manufacturing }: ManufacturingProps) {
  return (
    <section id="manufacturing" className="scroll-mt-24 bg-[#2C1A0E] py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Infrastructure"
          title={manufacturing.heading}
          description="Integrated capabilities designed for scale, consistency, and delivery confidence."
          light
        />

        <div className="grid gap-4 md:grid-cols-2">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.key} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-[#C9973A]/25 bg-[#3A2213] p-5">
                  <Icon className="text-[#C9973A]" size={22} />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#d9bb85]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]">
                    <PlaceholderText value={manufacturing[item.key]} />
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 rounded-2xl border border-[#C9973A]/25 bg-[#3A2213] p-6 md:p-8">
          <p className="text-sm leading-relaxed text-[#FAF6F0]/95 md:text-base">{manufacturing.process}</p>
        </Reveal>
      </div>
    </section>
  );
}
