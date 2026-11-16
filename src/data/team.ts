// ─────────────────────────────────────────────────────────────
// TEAM MEMBERS
//
// To add someone: copy one { ... } block, paste it in the right
// group, and fill in the fields. To remove someone who left: cut
// their block and paste a short version into `alumni` below.
//
// photo:  put the image in public/images/team/ and write its name,
//         e.g. "/images/team/jane-doe.jpg". Leave "" to show initials.
//         Photo priority: a headshot the person uploaded through the
//         lab Google Form ALWAYS replaces anything else. These currently
//         use photos from LinkedIn (Nov 2026): Colette, Hannah, Bahar,
//         Isabella, Rosa, Rami, Aisha, Zainab, Belle, Maryam, Epue, Simran.
//         Swap them out as soon as their form uploads are available.
//         Framing: square, head centred, roughly half the frame tall, with
//         a little space above the hair (see the existing photos).
// bio:    a few sentences. Any length works; it opens in a pop-up.
// email / linkedin / scholar / website: optional, leave "" if none.
// ─────────────────────────────────────────────────────────────

export type Member = {
  name: string;
  role: string;
  group: "Research staff" | "Postdoctoral fellows" | "PhD students" | "Master's students" | "Undergraduate students";
  photo: string;
  bio: string;
  email?: string;
  linkedin?: string;
  scholar?: string;
  website?: string;
  orcid?: string;
  /** a fun fact, shown in the bio pop-up */
  funFact?: string;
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
    bio: "Dr. Kayir completed his undergraduate training at Gulhane Military Medical Academy (GATA) in Turkey, and his PhD in Medical Pharmacology under the supervision of Prof. Tayfun Uzbay, with a dissertation on the relationship and co-morbidity between addiction and schizophrenia. He completed a post-doctoral fellowship in the Department of Psychiatry at the University of California San Diego with Prof. Athina Markou. He then worked as an Associate Professor of Medical Pharmacology at GATA, and as a researcher at Commat Ltd. and Norosaglik Inc. He has been the lab's Research Associate and Lab Manager since 2020, first at the University of Guelph and, since the lab's 2022 move, at Western University.",
  },

  // ── Postdoctoral fellows ───────────────────────────────────
  {
    name: "Dr. Abdalla Albeely",
    role: "Postdoctoral Fellow",
    group: "Postdoctoral fellows",
    photo: "/images/team/abdalla-albeely.jpg",
    bio: "Abdalla joined the lab in 2022 as a MITACS Accelerate Fellow, studying the behavioural and neurobiological effects of cannabis and psychedelic drugs in rats. Abdalla won Best Talk at the 2023 University of Guelph Neuroscience Day and a People's Choice award at Western's Postdoctoral Research Forum.",
    draft: true,
  },
  {
    name: "Dr. Hayley Thorpe",
    role: "Postdoctoral Fellow",
    group: "Postdoctoral fellows",
    photo: "/images/team/hayley-thorpe.jpg",
    linkedin: "https://www.linkedin.com/in/hayleythorpe",
    bio: "Hayley is a postdoctoral fellow co-supervised by Dr. Khokhar at Western University and Dr. Sanchez-Roige at the University of California San Diego. She completed her BSc in Neuroscience at Dalhousie University in 2015 and her MSc in Molecular and Cellular Biology at the University of Guelph in 2018. She was a PhD student in the Khokhar lab from 2019 to 2023, using preclinical techniques to investigate the relationship between genetics, cannabis use, and impulsivity. As a postdoctoral fellow, she now uses large-scale biobanks to explore the genetic factors underlying complex personality traits and psychopathologies that can be validated with animal models. She holds a CIHR Post-doctoral Fellowship and a NARSAD Young Investigator Grant, and is currently a visiting scholar at UC San Diego, bringing population and statistical genetics to the lab.",
    funFact: "Being part of the Khokhar lab sparked a love of 3D printing and modelling, now a hobby.",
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
    photo: "/images/team/rami-hamati.jpg",
    scholar: "https://scholar.google.com/citations?user=uu8qPQQAAAAJ",
    bio: "Rami joined the lab in February 2026 as a Schulich Post-doctoral Fellow, with a BSc in Neuroscience and Biology and an MSc and PhD in Neuroscience. Rami's research asks how drugs affect brain activity and psychiatric symptoms; the current project examines how cannabis affects 2-AG-related learning signals.",
    funFact: "Born on April Fool's Day.",
  },

  // ── Graduate students ──────────────────────────────────────
  {
    name: "Kendra Loedige",
    role: "PhD Candidate",
    group: "PhD students",
    photo: "/images/team/kendra-loedige.jpg",
    linkedin: "https://www.linkedin.com/in/kendra-loedige",
    bio: "Kendra joined the lab as an MSc student in 2023 and is now a PhD candidate supported by a CIHR CGS-D. Kendra's work has looked at transcriptomic differences in the Cell adhesion molecule 2 (Cadm2) knockout mouse and at how flavours change nicotine vapour self-administration in adolescent mice.",
    draft: true,
  },
  {
    name: "Mahmoud Hanafy",
    role: "PhD Candidate",
    group: "PhD students",
    photo: "",
    bio: "Mahmoud started a PhD in the lab in September 2024, supported by a CHRI Graduate Fellowship and the Jonathan and Joshua Scholarship.",
    draft: true,
  },
  {
    name: "Colette Mahr",
    role: "PhD Candidate",
    group: "PhD students",
    photo: "/images/team/colette-mahr.jpg",
    linkedin: "https://www.linkedin.com/in/colette-mahr-64510a218",
    bio: "Colette started a PhD in September 2025, supported by a Graduate Studentship for Research in Schizophrenia and Psychosis, after a BA in Neuroscience and Psychology at Macalester College in Minnesota. Colette's research looks at how early immune activation and adolescent cannabis exposure affect neuroinflammation and neural development.",
    funFact: "Has a pet lizard named Pancake.",
  },
  {
    name: "Azar Ayaz",
    role: "PhD Student",
    group: "PhD students",
    photo: "",
    bio: "Azar holds an MSc in Neuroscience from Western University and a BSc in Neuroscience and Cell & Molecular Biology from the University of Toronto. Azar studies synaptic plasticity in the endocannabinoid system, testing whether CB1-mediated suppression of synaptic inhibition in the visual cortex (V2L) and medial prefrontal cortex differs by sex after acute and chronic THC exposure.",
    funFact: "Hiked for five hours on Fairy Meadows, the second most dangerous mountain road in the world.",
  },
  {
    name: "Hannah Nicholson",
    role: "MSc Student",
    group: "Master's students",
    photo: "/images/team/hannah-nicholson.jpg",
    linkedin: "https://www.linkedin.com/in/hannah-nicholson2003/",
    bio: "Hannah started an MSc in September 2025, supported by a CIHR CGS-M, after a BSc (Hons.) in Life Sciences at Queen's University. Using an operant drug discrimination task, Hannah tests whether different cannabis flowers produce THC-like effects in rats and whether those effects match their labelled THC content.",
    funFact: "When not in the lab, usually found curled up with a book.",
  },

  // ── Undergraduate students ─────────────────────────────────
  {
    name: "Bahar Zali",
    role: "Undergraduate Research Assistant",
    group: "Undergraduate students",
    photo: "/images/team/bahar-zali.jpg",
    linkedin: "https://www.linkedin.com/in/baharzali",
    orcid: "https://orcid.org/0009-0001-7089-9408",
    bio: "Bahar is completing a Bachelor of Medical Sciences. Bahar's thesis looks at how blocking the CYP2C enzymes that break down THC changes the behavioural and physiological effects of cannabis in rodents, after both oral and inhaled THC, to help explain why people respond to cannabis so differently.",
    funFact: "Has broken 6 out of 10 fingers (so far).",
  },
  {
    name: "Sara Zaza",
    role: "Undergraduate Research Assistant",
    group: "Undergraduate students",
    photo: "",
    linkedin: "https://www.linkedin.com/in/sara-zaza-a73650268",
    orcid: "https://orcid.org/0009-0001-6736-4672",
    bio: "Sara is studying Clinical Kinesiology with a minor in Medical Cell Biology. In the lab, Sara supports behavioural neuroscience projects with rodent behaviour scoring, Western blotting, brain sectioning, immunohistochemistry, genotyping and drug-related behavioural experiments, and is especially interested in how exercise affects the nervous system.",
    funFact: "Can drink five cups of coffee in a day and still sleep like a baby.",
  },
  {
    name: "Isabella Ahmed",
    role: "Undergraduate Volunteer",
    group: "Undergraduate students",
    photo: "/images/team/isabella-ahmed.jpg",
    linkedin: "https://www.linkedin.com/in/isabella-ahmed-3a8751286/",
    bio: "Isabella is a second-year Medical Sciences student at Western who contributes to a nicotine vapour discrimination study and supports projects across the lab, from behavioural tests, injections, surgeries and perfusions to genotyping, brain tissue imaging and data collection.",
    funFact: "Played competitive soccer growing up and still plays for fun.",
  },
  {
    name: "Rosa Minseon Cha",
    role: "Independent Study Student",
    group: "Undergraduate students",
    photo: "/images/team/rosa-minseon-cha.jpg",
    linkedin: "https://www.linkedin.com/in/rosa-minseon-cha-a29843271",
    bio: "Rosa is completing a BMSc in Interdisciplinary Medical Science with a minor in Medical Cell Biology. Rosa's independent study looks at how the timing of adolescent cannabis exposure changes behaviour and the brain in rodents, and Rosa helps with experiments, neuroimaging analysis and data interpretation.",
    funFact: "Runs on caffeine.",
  },
  ...[
    "Aisha Siddiqui",
    "Lillian Zheng",
    "Zainab Siddiqui",
    "Siyeon You",
    "Maryam Al-Sabawi",
    "Belle Yuen",
    "Arshan Rajendram",
  ].map((name) => ({
    name,
    role: "Undergraduate Researcher",
    group: "Undergraduate students" as const,
    // Photos from LinkedIn (Nov 2026) for those confirmed in the lab;
    // replace with form uploads when available.
    photo: ["Aisha Siddiqui", "Zainab Siddiqui", "Belle Yuen", "Maryam Al-Sabawi"].includes(name)
      ? `/images/team/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`
      : "",
    bio: "",
  })),
  // ── MMS basic science rotation students (2026). Their master's is through the
  //    MMS program, not the lab, so they're listed after the lab's own MSc students.
  ...[
    { name: "Asghar Khan", photo: "/images/team/asghar-khan.jpg", linkedin: "https://www.linkedin.com/in/asghark/", bio: "Asghar is a first-year student in Western University's Master of Science in Interdisciplinary Medical Sciences (MMS) program, completing a basic science rotation in the lab in 2026. The rotation team got hands-on experience with core lab techniques, including transcardial perfusions in mice and freezing brain tissue for processing, and also designed and built this website." },
    { name: "Epue Iluebbey", photo: "/images/team/epue-iluebbey.jpg", linkedin: "https://www.linkedin.com/in/epue-iluebbey-809098236/", bio: "Epue is a first-year student in Western University's Master of Science in Interdisciplinary Medical Sciences (MMS) program, completing a basic science rotation in the lab in 2026. The rotation team got hands-on experience with core lab techniques, including transcardial perfusions in mice and freezing brain tissue for processing, and also designed and built this website." },
    { name: "Jeyany Jeyakumar", photo: "", bio: "Jeyany is a first-year student in Western University's Master of Science in Interdisciplinary Medical Sciences (MMS) program, completing a basic science rotation in the lab in 2026. The rotation team got hands-on experience with core lab techniques, including transcardial perfusions in mice and freezing brain tissue for processing, and also designed and built this website." },
    { name: "Simran Kaur", photo: "/images/team/simran-kaur.jpg", linkedin: "https://www.linkedin.com/in/simran-kaur-837596333/", bio: "Simran is a first-year student in Western University's Master of Science in Interdisciplinary Medical Sciences (MMS) program, completing a basic science rotation in the lab in 2026. The rotation team got hands-on experience with core lab techniques, including transcardial perfusions in mice and freezing brain tissue for processing, and also designed and built this website." },
  ].map((m) => ({
    ...m,
    role: "MMS Student, Basic Science Rotation",
    group: "Master's students" as const,
  })),
];

// ─────────────────────────────────────────────────────────────
// ALUMNI ("Wall of Fame") — name, what they did here, where they went.
// photo is optional.
// ─────────────────────────────────────────────────────────────
export type Alum = { name: string; was: string; now: string; photo?: string };

export const alumni: Alum[] = [
  { name: "Dr. Richard Quansah Amissah", was: "Postdoctoral Fellow, 2020–2025", now: "", photo: "/images/team/richard-quansah-amissah.jpg" },
  { name: "Dr. Patrick McCunn", was: "Postdoctoral Fellow, 2021–2024", now: "Running an investment-training company [NEEDS CONTENT: confirm]", photo: "/images/team/patrick-mccunn.jpg" },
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
  { name: "Jaiden Smith", was: "Undergraduate researcher, 2021", now: "Medical school [NEEDS CONTENT: which school]", photo: "/images/team/jaiden-smith.jpg" },
  { name: "Larissa Kouroukis", was: "Undergraduate researcher, 2022", now: "", photo: "/images/team/larissa-kouroukis.jpg" },
  { name: "Cara Suggett", was: "Undergraduate researcher, 2021", now: "Ottawa [NEEDS CONTENT: program or role]", photo: "/images/team/cara-suggett.jpg" },
  { name: "Emma Robertson", was: "Undergraduate researcher", now: "DVM student, Ontario Veterinary College", photo: "/images/team/emma-robertson.jpg" },
];
