"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Building2,
  ChevronLeft,
  ChevronRight,
  Landmark,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  PlaceholderText,
  Reveal,
  SectionHeading,
} from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type ClientsProps = {
  clients: CompanyProfileData["clients"];
};

const SLIDER_MS = 4500;

export default function Clients({ clients }: ClientsProps) {
  const [activeClient, setActiveClient] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveClient((prev) => (prev + 1) % clients.clientShowcase.length);
    }, SLIDER_MS);

    return () => window.clearInterval(timer);
  }, [clients.clientShowcase.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveMilestone((prev) => (prev + 1) % clients.milestones.length);
    }, SLIDER_MS + 600);

    return () => window.clearInterval(timer);
  }, [clients.milestones.length]);

  const currentClient = clients.clientShowcase[activeClient];

  return (
    <section id="clients" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Market Presence"
          title={clients.heading}
          description="Long-term partnerships across sectors and geographies built on quality and delivery reliability."
        />

        <Reveal>
          <div className="w-full rounded-3xl bg-[#FAF6F0] p-6 shadow-[0_12px_30px_-22px_rgba(74,44,10,0.45)] md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B]">
              Markets Served
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              {clients.markets.map((market) => (
                <span
                  key={market}
                  className="rounded-full border border-[#C9973A]/30 bg-white px-4 py-2 text-sm font-medium text-[#4A2C0A]"
                >
                  {market}
                </span>
              ))}
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B]">
              Client Sectors
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {clients.sectors.map((sector) => (
                <article
                  key={sector}
                  className="flex items-center gap-3 rounded-xl border border-[#C9973A]/20 bg-white p-4"
                >
                  <Landmark className="text-[#C9973A]" size={18} />
                  <span className="text-sm text-[#1A1A1A]">{sector}</span>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8 rounded-3xl border border-[#C9973A]/20 bg-white p-6 shadow-[0_12px_30px_-22px_rgba(74,44,10,0.45)] md:p-8">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B]">
              Companies Served
            </p>
            <h3 className="mt-2 font-heading text-2xl text-[#4A2C0A]">
              Brands We Have Served
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clients.servedCompanies.map((company) => (
              <Link
                key={company.name}
                href={company.website ?? "#"}
                target={company.website ? "_blank" : undefined}
                rel={company.website ? "noreferrer" : undefined}
                aria-label={`Visit ${company.name}`}
                className="group rounded-lg border border-[#C9973A]/20 bg-[#FAF6F0] p-4 transition-colors hover:border-[#C9973A]/45"
              >
                <div className="grid h-28 place-items-center rounded-lg bg-white p-3">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    width={160}
                    height={90}
                    className="h-auto max-h-20 w-auto object-contain"
                  />
                </div>
                <p className="mt-3 text-center text-sm font-semibold text-[#1A1A1A]">
                  {company.name}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 rounded-3xl bg-[#FAF6F0] p-6 shadow-[0_12px_30px_-22px_rgba(74,44,10,0.45)] md:p-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B]">
                Achievements & Milestones
              </p>
              <h3 className="mt-2 font-heading text-2xl text-[#4A2C0A]">
                Progress Timeline
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveMilestone(
                    (prev) =>
                      (prev - 1 + clients.milestones.length) %
                      clients.milestones.length,
                  )
                }
                className="rounded-full border border-[#C9973A]/25 p-2 text-[#4A2C0A] hover:bg-white"
                aria-label="Previous milestone"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveMilestone(
                    (prev) => (prev + 1) % clients.milestones.length,
                  )
                }
                className="rounded-full border border-[#C9973A]/25 p-2 text-[#4A2C0A] hover:bg-white"
                aria-label="Next milestone"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {clients.milestones.map((milestone, index) => (
              <motion.article
                key={`${milestone.year}-${index}`}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{
                  opacity: activeMilestone === index ? 1 : 0.55,
                  y: activeMilestone === index ? 0 : 8,
                }}
                transition={{ duration: 0.3 }}
                className={`rounded-2xl border p-4 ${
                  activeMilestone === index
                    ? "border-[#C9973A] bg-white"
                    : "border-[#C9973A]/20 bg-white/80"
                }`}
              >
                <BriefcaseBusiness className="text-[#C9973A]" size={18} />
                <p className="mt-3 font-heading text-xl text-[#4A2C0A]">
                  <PlaceholderText value={milestone.year} />
                </p>
                <p className="mt-2 text-sm text-[#6B6B6B]">
                  <PlaceholderText value={milestone.achievement} />
                </p>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
