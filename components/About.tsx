"use client";

import { Award, Lightbulb, Leaf, ShieldCheck, Target, Users } from "lucide-react";

import { GoldDivider, PlaceholderText, Reveal, SectionHeading } from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type AboutProps = {
  company: CompanyProfileData["company"];
  about: CompanyProfileData["about"];
};

const facts = [
  { label: "Name", key: "name" },
  { label: "Founded", key: "founded" },
  { label: "Headquarters", key: "headquarters" },
  { label: "Business Type", key: "businessType" },
  { label: "Legal Structure", key: "legalStructure" },
  { label: "Website", key: "website" },
] as const;

const valueIcons = [Award, Leaf, Users, Lightbulb];

export default function About({ company, about }: AboutProps) {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="About Us"
          title="Company Overview, Vision & Mission"
          description="A legacy of craftsmanship, scalable manufacturing, and dependable supply for business-critical requirements."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-3xl bg-[#FAF6F0] p-6 shadow-[0_10px_35px_-22px_rgba(74,44,10,0.55)] md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <ShieldCheck className="text-[#C9973A]" size={20} />
                <h3 className="font-heading text-2xl text-[#4A2C0A]">Company Facts</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {facts.map((fact) => (
                  <article key={fact.key} className="rounded-xl border border-[#C9973A]/20 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6B6B]">{fact.label}</p>
                    <p className="mt-2 text-sm text-[#1A1A1A]">
                      <PlaceholderText value={company[fact.key]} />
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-[#C9973A]/20 bg-white p-6 shadow-[0_10px_35px_-22px_rgba(74,44,10,0.55)] md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <Target className="text-[#C9973A]" size={20} />
                <h3 className="font-heading text-2xl text-[#4A2C0A]">Vision & Mission</h3>
              </div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#6B6B6B]">Vision</p>
              <p className="mt-2 text-lg leading-relaxed text-[#1A1A1A]">“{about.vision}”</p>
              <GoldDivider />
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#6B6B6B]">Mission</p>
              <p className="mt-2 text-lg leading-relaxed text-[#1A1A1A]">“{about.mission}”</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {about.coreValues.map((value, index) => {
            const Icon = valueIcons[index] ?? Award;

            return (
              <Reveal key={value.title} delay={index * 0.06}>
                <article className="h-full rounded-2xl bg-[#FAF6F0] p-5 shadow-[0_10px_35px_-24px_rgba(74,44,10,0.6)]">
                  <Icon className="text-[#C9973A]" size={22} />
                  <h4 className="mt-4 font-heading text-xl text-[#4A2C0A]">{value.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6B6B]">{value.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
