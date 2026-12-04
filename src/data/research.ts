// ─────────────────────────────────────────────────────────────
// RESEARCH page content.
//
// themes:      the big questions. "how" opens in a drop-down.
//              keyPapers = the start of a paper title exactly as it
//              appears in publications.json (first few words is enough).
// approaches:  the methods grid. Leave image "" until the lab sends its own photo
//              (the card then shows just the text).
// tools:       open-source hardware the lab has released.
// ─────────────────────────────────────────────────────────────

export const researchIntro =
  "We reverse-translate findings from patients into rodent models to find the causes behind co-occurring substance use and serious mental illness. Pre-clinical neuroimaging, electrophysiology, genetics and behaviour let us ask questions that can't be answered in people alone, with the goal of safer and more effective treatments.";

export const themes = [
  {
    title: "Schizophrenia and substance use",
    kicker: "Cracking the chicken-or-egg problem",
    image: "/images/research/schizophrenia-spectroscopy.png",
    figure: true,
    summary:
      "People with schizophrenia use alcohol, nicotine and cannabis at much higher rates than everyone else. We test the idea that a shared problem in the brain's reward circuit drives both: it may push at-risk adolescents toward substances, and the substances may in turn bring on psychosis.",
    how: "We model genetic and early-life risk in rats (for example, neurodevelopmental lesion and maternal immune activation models), then measure drinking and drug-taking, record circuit activity with multi-electrode arrays, and image the same animals with functional MRI and MR spectroscopy. We also test whether drugs like clozapine change these circuits.",
    keyPapers: [
      "The Link Between Schizophrenia and Substance Use Disorder",
      "Glutamine and GABA alterations in cingulate cortex",
      "Cannabis Vapour Exposure Alters Neural Circuit Oscillatory Activity",
    ],
  },
  {
    title: "Vaping and the adolescent brain",
    kicker: "Why age and sex matter",
    image: "/images/research/vaping-brain-connectivity.jpg",
    figure: true, // a data figure: shown whole, without cropping or effects
    homeImage: "/images/research/vaping-brain-networks.jpg", // simpler version for the home page card
    summary:
      "E-cigarettes and cannabis vapes reached teenagers faster than research could keep up. We study what vaped nicotine and cannabis, alone and together, do to the developing brain, and whether those changes last into adulthood.",
    how: "We built our own vapour exposure system (OpenVape) so we can deliver realistic doses of commercial e-liquids to adolescent and adult rats and mice. We then track reward learning, withdrawal, cognition and anxiety-like behaviour, and look at brain network connectivity with MRI.",
    keyPapers: [
      "Factors Influencing Juul E-Cigarette Nicotine",
      "Alcohol and Vapourized Nicotine Co-Exposure During Adolescence",
      "Effects of vapourized THC and voluntary alcohol drinking",
    ],
  },
  {
    title: "Cannabis, genes and routes of use",
    kicker: "Vaping, edibles and vulnerability",
    image: "/images/research/cannabis-brain-section.jpg",
    summary:
      "How someone uses cannabis (smoked, vaped or eaten), how old they are, their sex and their genes all change its effects. We study each of these, from large human genetic studies to edible poisoning in rats and pets.",
    how: "We run genome-wide association studies with partners such as 23andMe and the All of Us program, then test top hits like CADM2 in knockout mice. In parallel we compare pharmacokinetics and behaviour after vaped versus edible cannabis, and study accidental cannabis poisoning.",
    keyPapers: [
      "Genome-wide association studies of lifetime and frequency cannabis use",
      "The role of CADM2 in impulsivity",
      "Sex differences in the neural and behavioral effects of acute high-dose edible",
    ],
  },
  {
    title: "Open-source neuroscience",
    kicker: "Tools anyone can build",
    image: "/images/research/two-bottle-choice.jpg",
    summary:
      "Commercial lab equipment is expensive and hard to modify. We design low-cost, 3D-printed, Arduino-based devices, test them carefully and publish the full designs so other labs can build them too.",
    how: "Each tool is validated against standard methods and released with parts lists, code and build instructions. Our lab is part of the OpenBehavior leadership team, and this work received the 2024 Open & Reproducible Science Prize from the Society for Social Neuroscience.",
    keyPapers: [
      "OpenVape",
      "FARESHARE",
      "An open-source restraint system for magnetic resonance imaging",
    ],
  },
];

export const approaches = [
  {
    title: "Behavioural testing",
    image: "/images/research/behaviour.png",
    text: "Operant conditioning, drug discrimination, conditioned avoidance, object recognition, fear conditioning, pre-pulse inhibition and three-chamber sociability, to measure drug-taking alongside cognitive, social and psychiatric traits.",
  },
  {
    title: "Intravenous self-administration",
    image: "/images/research/iv-self-administration.jpg",
    text: "Animals learn to take a drug through an intravenous line by pressing a lever, the gold-standard model of drug-taking, relapse and motivation.",
  },
  {
    title: "Vapour self-administration",
    image: "/images/research/vapour-self-administration.jpg",
    text: "Animals choose to receive puffs of nicotine or cannabis vapour in our own exposure chambers, so we can study vaping the way people actually use it.",
  },
  {
    title: "Chemogenetics",
    image: "/images/research/schematic-chemogenetics.svg",
    text: "Designer receptors (DREADDs) let us switch specific brain circuits on or off and see how that changes substance use and mental-health-related behaviour.",
  },
  {
    title: "Electrophysiology",
    image: "/images/research/electrophysiology.png",
    text: "Custom multi-electrode arrays record local field potentials from several brain regions at once, so we can see how circuits talk to each other and how drugs change that.",
  },
  {
    title: "Fibre photometry",
    image: "/images/research/fibre-photometry.jpg",
    text: "A thin optical fibre reads out fluorescent sensors in a chosen brain region, tracking neurotransmitter release and neural activity in real time during behaviour.",
  },
  {
    title: "Calcium imaging",
    image: "/images/research/schematic-calcium-imaging.svg",
    text: "Imaging calcium signals lets us watch individual neurons fire, and see how drugs change the activity of whole populations of cells.",
  },
  {
    title: "RNA sequencing",
    image: "/images/research/schematic-rna-sequencing.svg",
    text: "Sequencing the RNA in brain tissue shows which genes are switched on or off, for example in Cadm2 knockout mice or after adolescent drug exposure.",
  },
  {
    title: "MRI and MR spectroscopy",
    image: "/images/research/mri-scanner.jpg",
    text: "Pre-clinical functional connectivity and spectroscopy, including in awake rats, give us brain measures that can be compared directly with patient studies.",
  },
];

export const tools = [
  {
    name: "OpenVape",
    text: "An open-source e-cigarette vapour exposure chamber for rodents.",
    links: [{ label: "Paper", href: "https://doi.org/10.1523/ENEURO.0279-20.2020" }],
  },
  {
    name: "FARESHARE",
    text: "Measures drinking microstructure for each rat while animals are housed together.",
    links: [{ label: "NIDA IRP feature", href: "https://irp.nida.nih.gov/tdi-featured-paper-may-2024/" }],
  },
  {
    name: "Automated two-bottle choice",
    text: "3D-printed, Arduino-controlled preference test with lick and volume sensing.",
    links: [{ label: "Paper", href: "https://doi.org/10.1016/j.ohx.2019.e00061" }],
  },
  {
    name: "Catalepsy bar test",
    text: "An automated bar test for measuring catalepsy in rats.",
    links: [{ label: "Paper", href: "https://pubmed.ncbi.nlm.nih.gov/?term=Open+Source+Automated+Bar+Test+Measuring+Catalepsy+Rats" }],
  },
  {
    name: "Low-cost multi-electrode array",
    text: "A light, customizable array for local field potential recordings.",
    links: [{ label: "Paper", href: "https://pubmed.ncbi.nlm.nih.gov/?term=Lightweight+Low-Cost+Customizable+Multi-Electrode+Array+Local+Field+Potential" }],
  },
  {
    name: "Awake-rat MRI restraint",
    text: "An open-source restraint system for imaging rats without anaesthesia.",
    links: [{ label: "Paper", href: "https://pubmed.ncbi.nlm.nih.gov/?term=open-source+restraint+system+magnetic+resonance+imaging+awake+rats" }],
  },
];
