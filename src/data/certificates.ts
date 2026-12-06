export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "Competition" | "Industry" | "Academic";
  description: string;
  image: string | null;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "crowd-it-2025",
    title: "1st Place Winner – Crowd IT 2025 (Student Category)",
    issuer: "Crowd IT 2025 • Universitas Pamulang",
    year: "2025",
    category: "Competition",
    description:
      "Awarded 1st Place in the Student Category for designing and developing the EcoBuddy mobile application prototype using the Design Thinking methodology.",
    image: null,
  },
  {
    id: "solu-contract-milestone",
    title: "Frontend Engineering & UI/UX Delivery",
    issuer: "PT Solu Filantropi Teknologi",
    year: "2024 – Present",
    category: "Industry",
    description:
      "Designed and shipped production HSE & patrol monitoring interfaces (GRACIA, G4S Smartpatrol, SIJEMPOL) using Vue.js, TypeScript, PHP, and Docker.",
    image: null,
  },
  {
    id: "matra-onsite",
    title: "3-Month On-Site System Deployment & User Training",
    issuer: "PT Matra Hillindo Teknologi",
    year: "2023",
    category: "Industry",
    description:
      "Successfully completed a 3-month on-site client support assignment covering web application installation, configuration, troubleshooting, and end-user training.",
    image: null,
  },
];
