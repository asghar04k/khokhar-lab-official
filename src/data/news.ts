// ─────────────────────────────────────────────────────────────
// NEWS. Newest first. To post news, copy a block to the TOP of the
// list and edit it.
//
// date:  "YYYY-MM" (or "YYYY-MM-DD"). Used for sorting and the label.
// image: optional, e.g. "/images/gallery/your-photo.jpg"
// link:  optional, an article / paper / tweet to read more.
// tag:   Award, Publication, People, Event, Funding or Media
//
// Items marked "from CV" were written from Dr. Khokhar's CV and
// should be checked by the lab before launch.
// ─────────────────────────────────────────────────────────────

export type NewsItem = {
  date: string;
  title: string;
  body: string;
  tag: "Award" | "Publication" | "People" | "Event" | "Funding" | "Media";
  image?: string;
  link?: { label: string; href: string };
};

export const news: NewsItem[] = [
  // ── 2026 (from CV) ───────────────────────────────────────
  {
    date: "2026-10",
    title: "Jibran named a MAX Trailblazer finalist",
    body: "Dr. Khokhar was a finalist for the 2026 MAX Trailblazer award in Science, Research & Technology.",
    tag: "Award",
  },
  {
    date: "2026-11",
    title: "Sushi night!",
    body: "The lab headed out for an all-you-can-eat sushi dinner at Hanata. A great turnout, and a well-earned sushi coma.",
    tag: "Event",
    image: "/images/gallery/sushi-night-2026.jpg",
  },
  {
    date: "2026-10",
    title: "Hayley receives a Young Investigator Grant",
    body: "Schulich News featured Dr. Hayley Thorpe's Young Investigator Grant, which supports her research untangling the genetic links between cannabis use and schizophrenia. So proud of you, Hayley!",
    tag: "Award",
    link: { label: "Schulich News", href: "https://www.schulich.uwo.ca/about/news/" },
  },
  {
    date: "2026-07",
    title: "Jibran takes on two new leadership roles",
    body: "Dr. Khokhar became an Associate Director of the Western Institute for Neuroscience and Chair of the Institute Advisory Board for the CIHR Institute of Neuroscience, Mental Health and Addiction.",
    tag: "People",
  },
  {
    date: "2026-04",
    title: "Amanda Lee completes her MSc",
    body: "Amanda wrapped up her Master's in the lab and is heading to medical school at Memorial University of Newfoundland. Congratulations, Amanda!",
    tag: "People",
  },
  {
    date: "2026-03",
    title: "New team grants for youth cannabis research",
    body: "The lab is part of two new CIHR Canadian Cannabis and Brain Health Consortium team grants, including Y-CONECT on youth cannabis outcomes, where Dr. Khokhar is a Co-PI. A new NSERC Discovery Grant will also fund open-source tool development for behavioural neuroscience.",
    tag: "Funding",
  },
  {
    date: "2026-02",
    title: "Awake-rat MRI restraint system published in eNeuro",
    body: "Richard, Mahmoud, Colette and colleagues released an open-source restraint system that lets us image rats with MRI while they're awake.",
    tag: "Publication",
    image: "/images/gallery/brain-section-scope.jpg",
  },
  {
    date: "2026-02",
    title: "Welcome, Rami!",
    body: "Dr. Rami Hamati joins the lab as a Schulich Post-doctoral Fellow.",
    tag: "People",
  },

  // ── 2025 (from CV) ───────────────────────────────────────
  {
    date: "2025-09",
    title: "Colette and Hannah join the lab",
    body: "Colette Mahr starts her PhD and Hannah Nicholson starts her MSc. Welcome to the team!",
    tag: "People",
  },
  {
    date: "2025-07",
    title: "Welcome, Marlaina!",
    body: "Dr. Marlaina Stocco joins the lab as a Western Post-doctoral Fellow.",
    tag: "People",
  },
  {
    date: "2025-06",
    title: "Jibran chairs the Gordon Research Conference on Cannabinoids",
    body: "After serving as Vice-Chair in 2023, Dr. Khokhar co-chaired the 2025 Gordon Research Conference on Cannabinoid Function in the CNS.",
    tag: "Event",
  },
  {
    date: "2025-06",
    title: "Research Society on Alcohol award",
    body: "Dr. Khokhar received the Research Society on Alcohol's Animal Research and Ethics Committee Award.",
    tag: "Award",
  },
  {
    date: "2025-05",
    title: "Cannabis use GWAS published in Molecular Psychiatry",
    body: "Led by Dr. Hayley Thorpe, our genome-wide association study of lifetime and frequency of cannabis use in 131,895 people is now out in Molecular Psychiatry.",
    tag: "Publication",
    link: { label: "Read the paper", href: "https://doi.org/10.1038/s41380-025-03219-2" },
  },
  {
    date: "2025-04",
    title: "Esther Choi completes her MSc",
    body: "Esther finished her Master's and is off to medical school at Queen's University. Congratulations, Esther!",
    tag: "People",
  },

  // ── 2024 and earlier (moved from the old site) ───────────
  {
    date: "2024-06",
    title: "Jibran receives the CPDD Young Investigator Award",
    body: "Dr. Khokhar received the Joseph Cochin Young Investigator Award from the College on Problems of Drug Dependence, given to researchers under 40 who have made major advances in the field of substance use disorders.",
    tag: "Award",
  },
  {
    date: "2024-06",
    title: "The lab goes to Genes, Brain, and Behavior to support Kendra",
    body: "Kendra Loedige was selected by IBANGS to present her work on transcriptomic differences in the Cadm2 knockout mouse. Esther, Pedro and Hayley also presented posters.",
    tag: "Event",
  },
  {
    date: "2024-05",
    title: "Iman Aziz defends her Master's thesis",
    body: "Iman defended her work on the short- and long-term outcomes of adolescent exposure to THC and nicotine, and was accepted to medical school in Ireland.",
    tag: "People",
  },
  {
    date: "2024-05",
    title: "Abdalla wins a People's Choice award",
    body: "Dr. Abdalla Albeely won a People's Choice award in the 120-Second Research Sprint at Western's Postdoctoral Research Forum, sprinting through his work on cannabis withdrawal.",
    tag: "Award",
  },
  {
    date: "2024-05",
    title: "FARESHARE recognized by NIDA IRP",
    body: "The NIDA Intramural Research Program highlighted Jude Frie's FARESHARE system, an open-source device that measures drinking microstructure in rodents.",
    tag: "Media",
    link: { label: "Read the feature", href: "https://irp.nida.nih.gov/tdi-featured-paper-may-2024/" },
  },
  {
    date: "2024-05",
    title: "Jude receives the CHRI Trainee of the Year Award",
    body: "Dr. Jude Frie received the 2023 Deb Comuzzi Children's Health Research Institute Trainee of the Year Award.",
    tag: "Award",
  },
  {
    date: "2024-04",
    title: "Congratulations, Dr. Jude Frie!",
    body: "Jude defended his PhD thesis, \"Open-source Tools to Facilitate Preclinical Alcohol and Nicotine Use Research\", at the University of Guelph.",
    tag: "People",
  },
  {
    date: "2024-03",
    title: "Open & Reproducible Science Award",
    body: "The Society for Social Neuroscience recognized the lab's commitment to open-source tools, including FARESHARE, OpenVape and our automated catalepsy and drinking apparatuses.",
    tag: "Award",
    link: { label: "Read more", href: "https://www.s4sn.org/open-reproducible-social-neuroscience" },
  },
  {
    date: "2024-03",
    title: "The lab goes to the Kinsmen Sugar Bush",
    body: "Our first social outing since moving to Western. Thank you to Kendra for organizing!",
    tag: "Event",
  },
  {
    date: "2023-12",
    title: "Nicotine vaping study in Neuropsychopharmacology",
    body: "Our latest paper shows how age and sex shape the behavioural, pharmacological and brain effects of nicotine vapour.",
    tag: "Publication",
    link: { label: "Read the paper", href: "https://www.nature.com/articles/s41386-023-01773-3" },
  },
  {
    date: "2023-08",
    title: "Jibran named a Canada Research Chair",
    body: "Dr. Khokhar was announced as a Tier 2 Canada Research Chair in Translational Neuropsychopharmacology, supporting the lab's work on the links between substance use and mental illness.",
    tag: "Award",
    link: { label: "Western News", href: "https://news.westernu.ca/2023/08/canada-research-chairs-western/" },
  },
  {
    date: "2023-07",
    title: "The NODD Lab goes to the GRC in Barcelona",
    body: "Jibran served as Vice-Chair, Abdalla was elected 2025 GRS Chair, and Hayley won Most Active Participant and Best Poster.",
    tag: "Event",
  },
  {
    date: "2023-05",
    title: "Dr. Hayley Thorpe defends her PhD",
    body: "Hayley defended her thesis on Cell Adhesion Molecule 2 and cannabis use vulnerability, and stayed on as a postdoctoral fellow.",
    tag: "People",
  },
  {
    date: "2022-10",
    title: "Dr. Bryan Jenkins: the lab's first PhD",
    body: "Bryan defended his thesis on how cannabis disrupts neural circuit dynamics and sensory filtering, then moved to Johns Hopkins as a postdoctoral fellow.",
    tag: "People",
  },
  {
    date: "2021-12",
    title: "The NODD Lab is moving to Western",
    body: "Dr. Khokhar joined Western University's Department of Anatomy & Cell Biology, and the lab began its move from Guelph to London, Ontario.",
    tag: "People",
  },
  {
    date: "2020-09",
    title: "Nicotine vapour more rewarding for adolescents than adults",
    body: "Our University of Guelph study was the first to show that adolescents respond differently to e-cigarette vapour than adults.",
    tag: "Media",
    link: { label: "U of G News", href: "https://news.uoguelph.ca/2020/09/nicotine-vapour-more-rewarding-for-adolescents-than-adults-reveals-u-of-g-study/" },
  },
];
