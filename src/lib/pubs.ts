import raw from "../data/publications.json";

export type Pub = {
  year: number | null;
  title: string;
  authors: string;
  venue: string;
  doi: string | null;
  pdf: string | null;
  type: "article" | "chapter" | "submitted";
  status: "published" | "accepted" | "submitted";
  featured?: boolean;
  blurb?: string;
  image?: string;
};

export const pubs = raw as Pub[];
export const published = pubs.filter((p) => p.status !== "submitted");

/** "View online": DOI if we have it, otherwise a PubMed search for the title. */
export function onlineUrl(p: Pub) {
  if (p.doi) return `https://doi.org/${p.doi}`;
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(p.title)}`;
}

/** Bold Dr. Khokhar; mark trainee authors (asterisk in the CV). */
export function authorsHtml(a: string) {
  const esc = a.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return esc
    .replace(/(Khokhar,\s*J\.\s*Y\.?|Khokhar,\s+J\.\s?Y\.|Khokhar J\.\s?Y\.?)/g, "<strong>$1</strong>")
    .replace(/\*/g, '<sup class="trainee" title="Lab trainee">*</sup>');
}

export function findPub(titleStart: string) {
  const t = titleStart.toLowerCase();
  return pubs.find((p) => p.title.toLowerCase().startsWith(t)) ?? pubs.find((p) => p.title.toLowerCase().includes(t));
}

export function journalOf(p: Pub) {
  return p.venue.split(/[.(;]|\s\d/)[0].replace(/,$/, "").trim();
}
