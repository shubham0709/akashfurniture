"use client";

import { Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import Link from "next/link";

import {
  PlaceholderText,
  Reveal,
  SectionHeading,
} from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type ContactProps = {
  company: CompanyProfileData["company"];
  contact: CompanyProfileData["contact"];
};

const iconMap = {
  LinkedIn: Globe,
  Instagram: Share2,
  Facebook: Globe,
} as const;

export default function Contact({ company, contact }: ContactProps) {
  const phoneNumbers = [company.phone, company.secondaryPhone].filter(
    Boolean,
  ) as string[];

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Contact"
          title={contact.heading}
          description="Reach out for tenders, bulk requirements, technical discussions, and partnership opportunities."
        />

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-lg border border-[#C9973A]/20 bg-[#FAF6F0] p-5 shadow-[0_10px_30px_-24px_rgba(74,44,10,0.45)]">
              <MapPin className="text-[#C9973A]" size={20} />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6B6B]">
                Address
              </p>
              <p className="mt-2 text-sm text-[#1A1A1A]">
                <PlaceholderText value={company.address} />
              </p>
            </article>

            {phoneNumbers.map((phone, index) => (
              <article
                key={`${phone}-${index}`}
                className="rounded-lg border border-[#C9973A]/20 bg-[#FAF6F0] p-5 shadow-[0_10px_30px_-24px_rgba(74,44,10,0.45)]"
              >
                <Phone className="text-[#C9973A]" size={20} />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6B6B]">
                  {index === 0 ? "Phone" : "Phone (Alternate)"}
                </p>
                <p className="mt-2 text-sm text-[#1A1A1A]">
                  <PlaceholderText value={phone} />
                </p>
              </article>
            ))}

            <article className="rounded-lg border border-[#C9973A]/20 bg-[#FAF6F0] p-5 shadow-[0_10px_30px_-24px_rgba(74,44,10,0.45)]">
              <Mail className="text-[#C9973A]" size={20} />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#6B6B6B]">
                Email
              </p>
              <p className="mt-2 text-sm text-[#1A1A1A]">
                <PlaceholderText value={company.email} />
              </p>
            </article>
          </div>
        </Reveal>

        {/* <Reveal className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-[#C9973A]/20">
            <iframe
              title="Company Location Map"
              src={contact.mapEmbedUrl}
              className="h-72 w-full bg-[#FAF6F0]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              srcDoc="<html><body style='margin:0;display:grid;place-items:center;height:100%;font-family:Inter,sans-serif;background:#FAF6F0;color:#6B6B6B;'>Map will appear here</body></html>"
            />
          </div>
        </Reveal> */}
      </div>
    </section>
  );
}
