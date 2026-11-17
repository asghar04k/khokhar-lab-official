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

/** Search text: title, authors, journal, year, plus the full names of lab members
 *  whose surname appears in the author list (so "Hakan Kayir" finds "Kayir, H."). */
export function searchText(p: Pub, people: string[]) {
  const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ");
  const authors = norm(p.authors);
  const extra = people.filter((n) => {
    const last = norm(n.replace(/^Dr\.\s*/, "")).trim().split(/\s+/).pop()!;
    return last.length > 2 && new RegExp(`\\b${last}\\b`).test(authors);
  });
  return norm(`${p.title} ${p.authors} ${p.venue} ${p.year ?? ""} ${extra.join(" ")}`).replace(/\s+/g, " ");
}

export function journalOf(p: Pub) {
  return p.venue.split(/[.(;]|\s\d/)[0].replace(/,$/, "").trim();
}
