// ─────────────────────────────────────────────────────────────
// Site-wide settings: lab name, contact details, social links.
// Edit the text between the quotes and save. That's it.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Khokhar Lab",
  longName: "Neurobiology of Dual Disorders",
  shortName: "Khokhar Lab",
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

// ─────────────────────────────────────────────────────────────
// HOMEPAGE VIDEO. Clips play one after another, muted, behind the top
// of the home page only (Dr. Khokhar's request, Nov 17 meeting).
// Put the .mp4 in public/videos/ and add a line. Keep clips short
// (10–30 s), with no animals, close-up faces, cage cards or room numbers.
// Empty the list ( heroVideos = [] ) to go back to the photo collage.
// Clips he picked from the USB: 15, 13, 19, 20, and Hakan setting up the
// boxes, e.g.  { src: "/videos/clip-15.mp4", poster: "/images/gallery/clip-15.jpg" },
// ─────────────────────────────────────────────────────────────
export const heroVideos: { src: string; poster: string }[] = [
  { src: "/videos/bmrf-hakan-facility.mp4", poster: "/images/gallery/bmrf-hakan-facility.jpg" },
  { src: "/videos/bmrf-corridor-walk.mp4", poster: "/images/gallery/bmrf-corridor-walk.jpg" },
  { src: "/videos/bmrf-hakan-talk.mp4", poster: "/images/gallery/bmrf-hakan-talk.jpg" },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/team", label: "Team" },
  { href: "/publications", label: "Publications" },
  { href: "/news", label: "News" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Join us" },
];
