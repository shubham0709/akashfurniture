import Link from "next/link";

import { PlaceholderText } from "@/components/Primitives";
import type { CompanyProfileData } from "@/types/company-profile";

type FooterProps = {
  company: CompanyProfileData["company"];
  nav: CompanyProfileData["nav"];
  note: string;
};

export default function Footer({ company, nav, note }: FooterProps) {
  return (
    <footer className="bg-[#2C1A0E] py-12 text-[#FAF6F0]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-[1.1fr_0.9fr] md:px-6">
        <div>
          <p className="font-heading text-2xl font-semibold">
            <PlaceholderText value={company.name} />
          </p>
          <p className="mt-2 text-[#f6e8d4]">{company.tagline}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d9bb85]">Quick Links</p>
          <ul className="mt-4 flex flex-wrap gap-4 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-[#C9973A]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#C9973A]/30 px-4 pt-5 text-sm text-[#ecd7b9] md:px-6">
        <p>
          © <PlaceholderText value={company.copyrightYear} /> <PlaceholderText value={company.name} />. All Rights
          Reserved.
        </p>
        <p className="mt-2">{note}</p>
      </div>
    </footer>
  );
}
