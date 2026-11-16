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
  /** order among featured papers (0 = first) */
  featuredRank?: number;
  blurb?: string;
  /** a picture of the paper's first page or figure; replaces the journal-style card */
  image?: string;
  /** clean journal name for the featured card, e.g. "Molecular Psychiatry" */
  journal?: string;
};

export const pubs = raw as Pub[];
export const published = pubs.filter((p) => p.status !== "submitted");
export const featuredPubs = pubs
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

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
  if (p.journal) return p.journal;
  return p.venue.split(/[.(;]|\s\d/)[0].replace(/,$/, "").trim();
}

/** Journal "look" for featured cards: colour and lettering people recognise.
 *  Add a journal here to style it; anything else gets the lab purple. */
const journalStyles: Record<string, { color: string; serif?: boolean; lower?: boolean }> = {
  "Nature Neuroscience": { color: "#c8102e", lower: true },
  "Molecular Psychiatry": { color: "#00609c", serif: true },
  "Neuropsychopharmacology": { color: "#1d4f91", serif: true },
  "Schizophrenia Bulletin": { color: "#6d1f3a", serif: true },
  "Translational Psychiatry": { color: "#00838f", serif: true },
  "Biological Psychiatry": { color: "#7a1f5c", serif: true },
};
export function journalStyle(p: Pub) {
  return journalStyles[journalOf(p)] ?? { color: "#4f2683", serif: true };
}

/** First author's surname + "et al.", e.g. "Thorpe et al." */
export function shortAuthors(a: string) {
  const first = a.split(",")[0].replace("*", "").trim();
  return a.includes(",") ? `${first} et al.` : first;
}

/** Text used by the publications search: authors, plus full names of lab members found in the author list. */
export function searchText(p: Pub, people: string[]) {
  const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ");
  const authors = norm(p.authors);
  const extra = people.filter((n) => {
    const last = norm(n.replace(/^Dr\.\s*/, "")).trim().split(/\s+/).pop()!;
    return last.length > 2 && new RegExp(`\\b${last}\\b`).test(authors);
  });
  return norm(`${p.title} ${p.authors} ${p.venue} ${p.year ?? ""} ${extra.join(" ")}`).replace(/\s+/g, " ");
}
