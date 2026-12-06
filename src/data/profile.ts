export interface SocialLink {
  label: string;
  href: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const PROFILE = {
  brand: "AD",
  collectionTag: "COLLECTION '26  •  ADAM DARUSMAN",
  name: "Adam",
  lastName: "Darusman",
  location: "Bojonggede, Jawa Barat",
  roles: [
    "Frontend Developer",
    "Vue.js & Next.js Specialist",
    "UI/UX Focused Engineer",
    "Interactive Web Developer",
  ],
  bio: "Frontend Developer with 3+ years of experience developing and maintaining scalable web applications using Vue.js, Next.js, React.js, Laravel, Angular, and PHP with a strong focus on UI/UX and high-performance interfaces.",
  email: "adam.darusman777@gmail.com",
  phone: "081401653101",
  portraitImage: "/assets/lanyard/lanyard-tes.png",
  portraitAlt: "Adam Darusman portrait card",
  socials: [
    { label: "GitHub", href: "https://github.com/AdamDarusman" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adam-darusman-66950a21b/" },
    { label: "Email", href: "mailto:adam.darusman777@gmail.com" },
  ] satisfies SocialLink[],
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "highlights", label: "About" },
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "timeline", label: "Timeline" },
  { id: "credentials", label: "Credentials" },
];
