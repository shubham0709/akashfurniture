import type { CompanyProfileData } from "@/types/company-profile";

export async function getCompanyProfileData(): Promise<CompanyProfileData> {
  const response = await fetch("/data/data.json", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load company profile JSON data.");
  }

  return (await response.json()) as CompanyProfileData;
}
