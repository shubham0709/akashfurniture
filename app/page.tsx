"use client";

import { useEffect, useState } from "react";

import About from "@/components/About";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Manufacturing from "@/components/Manufacturing";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import Sustainability from "@/components/Sustainability";
import { getCompanyProfileData } from "@/lib/data";
import type { CompanyProfileData } from "@/types/company-profile";
import ProductImages from "../components/ProductImages";
import { a } from "framer-motion/client";

export default function Home() {
  const [data, setData] = useState<CompanyProfileData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const payload = await getCompanyProfileData();
        if (isMounted) {
          setData(payload);
        }
      } catch {
        if (isMounted) {
          setError(
            "Could not load profile data. Please verify /public/data/data.json.",
          );
        }
      }
    };

    void loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (error) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#FAF6F0] px-6 text-center">
        <div>
          <p className="font-heading text-3xl text-[#4A2C0A]">
            Data Load Error
          </p>
          <p className="mt-3 text-sm text-[#6B6B6B]">{error}</p>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#FAF6F0]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#C9973A]/25 border-t-[#C9973A]" />
      </main>
    );
  }

  return (
    <>
      <Navbar companyName={data.company.name} navItems={data.nav} />
      <main>
        <Hero
          hero={data.hero}
          companyName={data.company.name}
          kpis={data.kpis}
        />
        <About company={data.company} about={data.about} />
        <Products products={data.products} />
        <ProductImages images={data.productImages} />
        <Manufacturing manufacturing={data.manufacturing} />
        <Clients clients={data.clients} />
        <Sustainability sustainability={data.sustainability} />
        <Contact company={data.company} contact={data.contact} />
      </main>
      <Footer
        company={data.company}
        nav={data.nav}
        note={data.footer.officialNote}
      />
    </>
  );
}
