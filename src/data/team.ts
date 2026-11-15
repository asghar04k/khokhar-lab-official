// ─────────────────────────────────────────────────────────────
// TEAM MEMBERS
//
// To add someone: copy one { ... } block, paste it in the right
// group, and fill in the fields. To remove someone who left: cut
// their block and paste a short version into `alumni` below.
//
// photo:  put the image in public/images/team/ and write its name,
//         e.g. "/images/team/jane-doe.jpg". Leave "" to show initials.
// bio:    a few sentences. Any length works; it opens in a pop-up.
// email / linkedin / scholar / website: optional, leave "" if none.
// ─────────────────────────────────────────────────────────────

export type Member = {
  name: string;
  role: string;
  group: "Research staff" | "Postdoctoral fellows" | "Graduate students" | "Undergraduate students";
  photo: string;
  bio: string;
  email?: string;
  linkedin?: string;
  scholar?: string;
  website?: string;
  /** true = bio was drafted from the CV and still needs the person's own words */
  draft?: boolean;
};

export const team: Member[] = [
  // ── Research staff ─────────────────────────────────────────
  {
    name: "Dr. Hakan Kayir",
    role: "Research Associate & Lab Manager",
    group: "Research staff",
    photo: "/images/team/hakan-kayir.jpg",
    bio: "Dr. Kayir completed his undergraduate training at Gulhane Military Medical Academy (GATA) in Turkey, and his PhD in Medical Pharmacology under the supervision of Prof. Tayfun Uzbay, with a dissertation on the relationship and co-morbidity between addiction and schizophrenia. He completed a post-doctoral fellowship in the Department of Psychiatry at the University of California San Diego with Prof. Athina Markou. He then worked as an Associate Professor of Medical Pharmacology at GATA, and as a researcher at Commat Ltd. and Norosaglik Inc. He has been the lab's Research Associate and Lab Manager since 2020.",
  },

  // ── Postdoctoral fellows ───────────────────────────────────
  {
    name: "Dr. Abdalla Albeely",
    role: "Postdoctoral Fellow",
    group: "Postdoctoral fellows",
    photo: "/images/team/abdalla-albeely.jpg",
    bio: "Abdalla joined the lab in 2022 as a MITACS Accelerate Fellow, studying the behavioural and neurobiological effects of cannabis and psychedelic drugs in rats. He won Best Talk at the 2023 University of Guelph Neuroscience Day and a People's Choice award at Western's Postdoctoral Research Forum.",
    draft: true,
  },
  {
    name: "Dr. Hayley Thorpe",
    role: "Postdoctoral Fellow",
    group: "Postdoctoral fellows",
    photo: "/images/team/hayley-thorpe.jpg",
    linkedin: "https://www.linkedin.com/in/hayleythorpe",
    bio: "Hayley is a postdoctoral fellow co-supervised by Dr. Khokhar at Western University and Dr. Sanchez-Roige at the University of California San Diego. She completed her BSc in Neuroscience at Dalhousie University in 2015 and her MSc in Molecular and Cellular Biology at the University of Guelph in 2018. She was a PhD student in the Khokhar lab from 2019 to 2023, using preclinical techniques to investigate the relationship between genetics, cannabis use, and impulsivity. As a postdoctoral fellow, she now uses large-scale biobanks to explore the genetic factors underlying complex personality traits and psychopathologies that can be validated with animal models. She holds a CIHR Post-doctoral Fellowship and a NARSAD Young Investigator Grant.",
  },
  {
    name: "Dr. Marlaina Stocco",
    role: "Postdoctoral Fellow",
    group: "Postdoctoral fellows",
    photo: "",
    bio: "Marlaina joined the lab in July 2025 as a Western Post-doctoral Fellow.",
    draft: true,
  },
  {
    name: "Dr. Rami Hamati",
    role: "Postdoctoral Fellow",
    group: "Postdoctoral fellows",
    photo: "",
    bio: "Rami joined the lab in February 2026 as a Schulich Post-doctoral Fellow.",
    draft: true,
  },

  // ── Graduate students ──────────────────────────────────────
  {
    name: "Mahmoud Hanafy",
    role: "PhD Candidate",
    group: "Graduate students",
    photo: "",
    bio: "Mahmoud started his PhD in September 2024. He holds a CHRI Graduate Fellowship and the Jonathan and Joshua Scholarship.",
    draft: true,
  },
  {
    name: "Kendra Loedige",
    role: "PhD Candidate",
    group: "Graduate students",
    photo: "/images/team/kendra-loedige.jpg",
    linkedin: "https://www.linkedin.com/in/kendra-loedige",
    bio: "Kendra joined the lab as an MSc student in 2023 and is now a PhD candidate supported by a CIHR CGS-D. Her work has looked at transcriptomic differences in the Cell adhesion molecule 2 (Cadm2) knockout mouse and at how flavours change nicotine vapour self-administration in adolescent mice.",
    draft: true,
  },
  {
    name: "Colette Mahr",
    role: "PhD Candidate",
    group: "Graduate students",
    photo: "",
    bio: "Colette started her PhD in September 2025, supported by a Graduate Studentship for Research in Schizophrenia and Psychosis.",
    draft: true,
  },
  {
    name: "Hannah Nicholson",
    role: "MSc Candidate",
    group: "Graduate students",
    photo: "",
    bio: "Hannah started her MSc in September 2025, supported by a CIHR CGS-M.",
    draft: true,
  },

  // ── Undergraduate students ─────────────────────────────────
  ...[
    "Aisha Siddiqui",
    "Lillian Zheng",
    "Zainab Siddiqui",
    "Bahar Zali Kah Kesh",
    "Siyeon You",
    "Maryam Al-Sabawi",
    "Sara Zaza",
    "Belle Yuen",
    "Arshan Rajendram",
  ].map((name) => ({
    name,
    role: "Undergraduate Researcher",
    group: "Undergraduate students" as const,
    photo: "",
    bio: "",
  })),
];

// ─────────────────────────────────────────────────────────────
// ALUMNI ("Wall of Fame") — name, what they did here, where they went.
// photo is optional.
// ─────────────────────────────────────────────────────────────
export type Alum = { name: string; was: string; now: string; photo?: string };

export const alumni: Alum[] = [
  { name: "Dr. Richard Quansah Amissah", was: "Postdoctoral Fellow, 2020–2025", now: "", photo: "/images/team/richard-quansah-amissah.jpg" },
  { name: "Dr. Patrick McCunn", was: "Postdoctoral Fellow, 2021–2024", now: "", photo: "/images/team/patrick-mccunn.jpg" },
  { name: "Dr. Jude Frie", was: "PhD, 2019–2024", now: "Medical Physics Resident, UBC", photo: "/images/team/jude-frie.jpg" },
  { name: "Dr. Bryan Jenkins", was: "PhD, 2018–2022", now: "Postdoctoral Fellow, Johns Hopkins", photo: "/images/team/bryan-jenkins.jpg" },
  { name: "Dr. Emily Sullivan", was: "PhD (co-advised), 2017–2022", now: "Postdoctoral Fellow, UNC-Chapel Hill" },
  { name: "Amanda Lee", was: "MSc, 2024–2026", now: "MD student, Memorial University" },
  { name: "Esther Choi", was: "MSc, 2023–2025", now: "MD student, Queen's University", photo: "/images/team/esther-choi.jpg" },
  { name: "Iman Aziz", was: "MSc, 2022–2024", now: "Medical student, RCSI", photo: "/images/team/iman-aziz.jpg" },
  { name: "Pedro Marinho", was: "MSc, 2022–2024", now: "PhD student, University of Toronto", photo: "/images/team/pedro-marinho.jpg" },
  { name: "Jessica Ruffolo", was: "MSc, 2020–2022", now: "PhD student, University of Calgary", photo: "/images/team/jessica-ruffolo.jpg" },
  { name: "Shahnaza Hamidullah", was: "MSc, 2018–2020", now: "MD/PhD student, Western University", photo: "/images/team/shahnaza-hamidullah.jpg" },
  { name: "Farah Wahbeh", was: "MBS, 2018–2019", now: "MD student, Weill Cornell", photo: "/images/team/farah-wahbeh.jpg" },
  { name: "Chuyun Chen", was: "MBS, 2020–2021", now: "" },
  { name: "Claudia Lutelmowski", was: "Undergraduate thesis, 2018", now: "PhD student, University of Toronto", photo: "/images/team/claudia-lutelmowski.jpg" },
  { name: "Abanoub Aziz Rizk", was: "Undergraduate thesis, 2018", now: "MD student, University of Ottawa", photo: "/images/team/abanoub-rizk.jpg" },
  { name: "Karling Luciani", was: "Undergraduate thesis, 2020", now: "MSc student, UBC", photo: "/images/team/karling-luciani.jpg" },
  { name: "Danna Ellner-Yerushalmi", was: "Undergraduate thesis, 2019", now: "MD student, Queen's University", photo: "/images/team/danna-ellner-yerushalmi.jpg" },
  { name: "Mohammad Shoaib", was: "Undergraduate thesis, 2019", now: "MSc student, University of Toronto" },
  { name: "Ahmad Hassan", was: "Undergraduate researcher, 2021", now: "MD student, University of Calgary" },
  { name: "Omar Anany", was: "Undergraduate researcher, 2022", now: "MD student, University of Ottawa" },
  { name: "Sonia Persaud", was: "Undergraduate researcher, 2024", now: "MD student, Queen's University" },
  { name: "Jaiden Smith", was: "Undergraduate researcher, 2021", now: "", photo: "/images/team/jaiden-smith.jpg" },
  { name: "Larissa Kouroukis", was: "Undergraduate researcher, 2022", now: "", photo: "/images/team/larissa-kouroukis.jpg" },
  { name: "Cara Suggett", was: "Undergraduate researcher, 2021", now: "", photo: "/images/team/cara-suggett.jpg" },
  { name: "Emma Robertson", was: "Undergraduate researcher", now: "DVM student, Ontario Veterinary College", photo: "/images/team/emma-robertson.jpg" },
];
