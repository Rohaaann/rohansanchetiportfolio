/**
 * Certifications data for the Certifications section.
 * Update names/issuers as you add or complete more.
 */

export interface Certification {
  name: string;
  issuer?: string;
}

/** Highlighted / major certifications */
export const CERTIFICATIONS: Certification[] = [
  { name: "Microsoft Certified: Azure Security Technologies (AZ-500)", issuer: "Microsoft" },
  { name: "IBM Certified Business Analyst", issuer: "IBM" },
  { name: "Oracle certifications (multiple)", issuer: "Oracle" },
  { name: "LinkedIn Learning certifications", issuer: "LinkedIn" },
  { name: "Prompt Engineering for Generative AI", issuer: "LinkedIn / Coursera" },
  { name: "Advanced Linux Kernel", issuer: "Linux Foundation / Platform" },
  { name: "Additional certifications in cloud, security, data & business analysis", issuer: "Various" },
];
