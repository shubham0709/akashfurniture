"use client";

import { Leaf, Recycle, Trees } from "lucide-react";

import { Reveal, SectionHeading } from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type SustainabilityProps = {
  sustainability: CompanyProfileData["sustainability"];
};

const icons = [Trees, Recycle, Leaf];

export default function Sustainability({ sustainability }: SustainabilityProps) {
  return (
    <section id="sustainability" className="scroll-mt-24 bg-[#F4FAF4] py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Sustainability"
          title={sustainability.heading}
          description="Environmental stewardship is integrated into our sourcing, production, and delivery process."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {sustainability.items.map((item, index) => {
            const Icon = icons[index] ?? Leaf;

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-emerald-200 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(16,95,63,0.45)]">
                  <Icon className="text-emerald-600" size={24} />
                  <h3 className="mt-4 font-heading text-2xl text-[#1A1A1A]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#476056]">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
