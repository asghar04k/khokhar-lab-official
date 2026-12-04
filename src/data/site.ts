// ─────────────────────────────────────────────────────────────
// Site-wide settings: lab name, contact details, social links.
// Edit the text between the quotes and save. That's it.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Khokhar Lab",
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
    // Dr. Khokhar's own account, listed at the bottom of every page
    xPersonal: "https://x.com/DrJKhokhar",
    xPersonalHandle: "@DrJKhokhar",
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
// No sound: Dr. Khokhar asked (Dec 3) for the audio to be stripped and each clip
// trimmed to a short, steady shot (no pans, zooms or shaky hand-held parts).
// These are Dr. Khokhar's picks from the USB (fixed versions, Nov 24),
// shrunk to 720p. Originals: Downloads/🔬 Research/Khokhar Lab/Fixed videos (USB, Nov 24).
// Clip 12 is cut to its first 25 s because an animal is visible in the chamber later on.
// ─────────────────────────────────────────────────────────────
export const heroVideos: { src: string; poster: string }[] = [
  { src: "/videos/lab-vapour-tank.mp4", poster: "/images/gallery/lab-vapour-tank.jpg" },     // USB 15
  { src: "/videos/lab-chambers.mp4", poster: "/images/gallery/lab-chambers.jpg" },           // USB 13
  { src: "/videos/lab-hakan-setup.mp4", poster: "/images/gallery/lab-hakan-setup.jpg" },     // USB 17, Hakan setting up the boxes
  { src: "/videos/lab-tank-assembly.mp4", poster: "/images/gallery/lab-tank-assembly.jpg" }, // USB 12 (first 25 s)
  { src: "/videos/lab-monitoring.mp4", poster: "/images/gallery/lab-monitoring.jpg" },       // USB 19
  { src: "/videos/lab-watching.mp4", poster: "/images/gallery/lab-watching.jpg" },           // USB 20
  { src: "/videos/lab-data-capture.mp4", poster: "/images/gallery/lab-data-capture.jpg" },   // USB 21
  { src: "/videos/lab-khokhar-monitor.mp4", poster: "/images/gallery/lab-khokhar-monitor.jpg" }, // USB 21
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
