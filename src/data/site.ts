// ─────────────────────────────────────────────────────────────
// Site-wide settings: lab name, contact details, social links.
// Edit the text between the quotes and save. That's it.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Khokhar Lab",
  longName: "Neurobiology of Dual Disorders",
  shortName: "Khokhar Lab",
  // Older name, no longer used as the main title (Nov 2026 feedback from Hakan).
  oldName: "The Lab of NODD",
  tagline:
    "We study why addiction and serious mental illness so often show up together, and what that means for treatment.",
  department: "Department of Anatomy and Cell Biology",
  school: "Schulich School of Medicine & Dentistry",
  university: "Western University",
  address: "Medical Sciences Building, Room 472 · 1151 Richmond St., London, ON N6A 3K7",
  office: "MSB 472",
  email: "jkhokha@uwo.ca",
  // Logo: drop the new file into public/images/brand/ and change this path.
  logo: "/images/brand/logo-current.png",
  socials: {
    x: "https://x.com/JKhokharLab",
    xHandle: "@JKhokharLab",
    // Add more when the lab has them, e.g.
    // instagram: "https://instagram.com/...",
    // bluesky: "https://bsky.app/profile/...",
    scholar: "https://scholar.google.com/scholar?q=Jibran+Khokhar",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/people", label: "People" },
  { href: "/publications", label: "Publications" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Join / Contact" },
];
