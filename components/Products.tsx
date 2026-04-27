"use client";

import {
  Armchair,
  Briefcase,
  CheckCircle2,
  Package,
  PencilRuler,
  Sailboat,
  Warehouse,
} from "lucide-react";

import { Reveal, SectionHeading } from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type ProductsProps = {
  products: CompanyProfileData["products"];
};

const categoryIcons = [Armchair, Briefcase, PencilRuler, Package, Sailboat, Warehouse];

export default function Products({ products }: ProductsProps) {
  return (
    <section id="products" className="scroll-mt-24 bg-[#FAF6F0] py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Offerings"
          title={products.heading}
          description="Built for homes, offices, and industrial supply chains with robust quality standards."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.categories.map((category, index) => {
            const Icon = categoryIcons[index] ?? Package;

            return (
              <Reveal key={category.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-[#C9973A]/20 bg-white p-6 shadow-[0_12px_30px_-20px_rgba(74,44,10,0.45)]">
                  <Icon className="text-[#C9973A]" size={24} />
                  <h3 className="mt-4 font-heading text-2xl text-[#4A2C0A]">{category.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B6B6B]">{category.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 rounded-3xl bg-white p-6 shadow-[0_12px_30px_-22px_rgba(74,44,10,0.45)] md:p-8">
          <h3 className="font-heading text-2xl text-[#4A2C0A]">Services</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {products.services.map((service) => (
              <li key={service} className="flex items-start gap-3 rounded-xl border border-[#C9973A]/20 p-4">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#C9973A]" size={18} />
                <span className="text-sm text-[#1A1A1A]">{service}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
