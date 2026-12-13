"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Linkedin, Instagram, Facebook, Mail } from "lucide-react";
import MobileNav from "@/components/ui/MobileNav";
import { UNIT_TOTALS, isHiddenAuthor, isHiddenMember, isHiddenThemeKey } from "@/content/researchUnit";

// ─── Design tokens — identical to main site ──────────────────────────────────
const COLORS = {
  ink: "#1F2A33",
  bg: "#F5F7F6",
  blue: "#2F5D8A",
  green: "#3F8F6B",
  gold: "#E0B63E",
  art: "#5FA58B",
  data: "#2E9C9A",
  mech: "#C9A23A",
};

const DARK_BG = "#081824";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: y, behavior: "smooth" });
}

// Same Pill component as main site
function Pill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
      style={{ background: "rgba(47,93,138,0.08)", color }}
    >
      {label}
    </span>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

// Map of the Unknown — the SOS open research platform (formerly Discovery Commons).
const MAP_OF_THE_UNKNOWN = {
  url: "https://discovery-commons.vercel.app/",
  stages: ["Question", "Hypothesis", "Data / Simulation", "Statistics", "Interpretation", "Insight"],
  features: [
    {
      title: "A question earns credit",
      body: "Unanswered questions, half-formed hypotheses, and early observations are first-class contributions. Each marks a place on the frontier of discovery.",
    },
    {
      title: "Seal, then reveal",
      body: "Every contribution is SHA-256 hashed and timestamped. Sealed work publishes only its hash, so priority is protected before the content is shared.",
    },
    {
      title: "You control visibility",
      body: "Private, shared with collaborators, public, or sealed, chosen per contribution. Credit is tracked across idea, data, method, analysis, and validation.",
    },
  ],
};

// Portrait convention for DIRECTORS and SCIENTISTS: the card crops to 3:4 with
// object-top, so supply a portrait (or square) image at ≥1200px wide. The house
// style is an environmental / fieldwork portrait rather than a studio headshot.
const DIRECTORS = [
  {
    name: "Cong Liu",
    title: "Research Director, SOS Research Unit",
    affiliation: "Associate at Museum of Comparative Zoology, Harvard University",
    role: "Entomologist · AI Scientist · Sustainability Advocate",
    phd: "Ph.D. Ecology and Evolution — OIST (2018)",
    bio: "Cong Liu brings deep domain expertise in ant systematics, conservation genomics, and biosecurity, combined with industry-grade AI and data science capabilities from the pharmaceutical sector. His work spans three continents, 15+ years of research experience, and 34+ peer-reviewed publications.",
    metrics: [
      { label: "Publications", value: "34+" },
      { label: "Citations", value: "800+" },
      { label: "Experience", value: "15+ yrs" },
      { label: "Fieldwork", value: "3 continents" },
    ],
    themes: ["Ant Systematics", "Conservation Genomics", "Macroevolution", "AI for medical and pharmaceutical applications"],
    website: "https://personal-website-chi-dusky.vercel.app/",
    photo: "/pics/Cong.jpg",
    photoAlt: "Cong Liu",
    accentColor: COLORS.data,
  },
  {
    name: "Wei-Ping Chan",
    title: "Research Director, SOS Research Unit",
    affiliation: "Associate at Department of Organismic and Evolutionary Biology, Harvard University",
    role: "Exploratory Data Scientist · Interdisciplinary Researcher",
    phd: "Ph.D. Organismic and Evolutionary Biology — Harvard (2023)",
    bio: "Wei-Ping Chan is an interdisciplinary researcher working across high-throughput imaging, physics-informed ecological modeling, and causal inference, with expertise in Lepidoptera biology and climate–biodiversity systems. His work integrates biological observation with data-driven analysis across scales and domains.",
    metrics: [
      { label: "Publications", value: "6+" },
      { label: "High-impact journals", value: "Nature, Science" },
      { label: "Experience", value: "15+ yrs" },
      { label: "Key projects", value: "4 major" },
    ],
    themes: ["Nature Digitization & AI", "Climate Change Biology", "Morphological quantification", "Bioinspirations"],
    website: "https://wpchanwork.github.io/wei-ping_chan/home.html",
    photo: "/pics/Wei-Ping.jpg",
    photoAlt: "Wei-Ping Chan",
    accentColor: COLORS.art,
  },
];

// ─── Research Scientists ──────────────────────────────────────────────────────
// To add a member, follow README_AI.md in this folder: it lists every other
// place that must change too (publications, themes, header totals, About page).
// Push one more object onto the array below; the layout stacks automatically.
// Fields:
//   name / title / affiliation / role   — card header (keep title as "Research Scientist, SOS Research Unit")
//   bio                                  — 2–4 sentence introduction
//   themes                               — Research focus tags; 3–5 recommended
//   education                            — newest first; may be an empty array
//   links                                — external link buttons; the first renders solid, the rest outlined
//   photo / photoAlt                     — portrait under /public/pics/ (portrait orientation, or croppable to 3:4)
//   accentColor                          — pick one from COLORS to give each member an identity color on the card
const SCIENTISTS: Array<{
  name: string;
  title: string;
  affiliation: string;
  role: string;
  bio: string;
  themes: string[];
  education: Array<{ degree: string; institution: string; years: string }>;
  links: Array<{ label: string; url: string }>;
  photo: string;
  photoAlt: string;
  accentColor: string;
}> = [
  {
    name: "Wen-Chien Lee",
    title: "Research Scientist, SOS Research Unit",
    affiliation: "Postdoctoral Research Fellow, National Taiwan University",
    role: "Atmospheric Chemist · Aerosol Scientist",
    bio: "Wen-Chien Lee is an atmospheric chemist tracing the emission, formation, and evolution of aerosol particles, together with their physicochemical properties. The work combines laboratory experiments, field measurements, and data analysis to resolve how these particles form and transform in the atmosphere — linking molecular-scale chemistry to the air quality and climate signals observed at regional scales.",
    themes: [
      "Atmospheric Chemistry",
      "Aerosol Formation & Evolution",
      "Emission Source Tracing",
      "Physicochemical Characterization",
      "Field & Laboratory Measurement",
    ],
    education: [
      {
        degree: "Ph.D. in Chemistry and Biological Chemistry",
        institution: "Nanyang Technological University, Singapore",
        years: "Aug 2015 – Oct 2019",
      },
      {
        degree: "B.S. in Atmospheric Sciences",
        institution: "National Taiwan University, Taipei, Taiwan",
        years: "Sep 2011 – Jun 2015",
      },
    ],
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=7_NEHAgAAAAJ&hl=en" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/wen-chien-lee/" },
    ],
    photo: "/pics/Wen-Chien.webp",
    photoAlt: "Wen-Chien Lee",
    accentColor: COLORS.green,
  },
  {
    // Bio from QT_bio_SOS.docx (2026-11-26), English only. Education from
    // https://qt37t247.github.io/cv/
    name: "Qian Tang",
    title: "Research Scientist, SOS Research Unit",
    affiliation: "Research Associate, Florida Museum of Natural History",
    role: "Ecologist · Evolutionary Biologist",
    bio: "Qian Tang is an ecologist and an evolutionary biologist. Qian uses both simulations and empirical data to investigate eco-evolutionary responses of different organisms to environmental change. Qian is particularly interested in discovering mechanisms that drive adaptation at different spatial and temporal scales. Qian is now working on a project that investigates the evolution of silk, aiming to explore the origin and the ecological context of the silk diversity in Lepidoptera (moths and butterflies) and Trichoptera (caddisflies).",
    themes: ["Ecology", "Population Genomics", "Phylogenetics", "Entomology"],
    education: [
      {
        degree: "Ph.D., Department of Biological Sciences",
        institution: "National University of Singapore, Singapore",
        years: "2011 – 2016",
      },
      {
        degree: "B.Sc., School of Life Sciences",
        institution: "Wuhan University, Wuhan, China",
        years: "2007 – 2011",
      },
    ],
    links: [
      { label: "Personal Website", url: "https://qt37t247.github.io/" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=yY5Ds1sAAAAJ" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/qian-tang-nus/" },
    ],
    photo: "/pics/Qian-Tang.jpg",
    photoAlt: "Qian Tang",
    accentColor: COLORS.blue,
  },
];

// Theme card images crop to aspect-[16/7] (≈2.29:1), so supply landscape images
// at ≥1600px wide. A portrait source loses most of its height to the crop —
// see the TODO(image) notes below for the two that currently do.
const THEMES = [
  {
    number: "01",
    title: "Nature Digitization & Bioinspired Translation",
    type: "Overlap" as const,
    color: COLORS.data,
    photo: "/pics/IoBI.jpg",
    description:
      "Developing integrated pipelines that translate natural systems into structured, computationally accessible data and extend them into real-world applications. This includes large-scale digitization workflows, imaging and spectral acquisition, and the use of machine learning to enable the Internet of Bioinspiration (IoBI). These pipelines further support the discovery and prototyping of bioinspired materials and structures by connecting biological patterns with engineering and design contexts.",
    liu: "AI/ML pipelines for ant morphology (Nature Methods, 2026)",
    chan: "Multispectral imaging systems for Lepidoptera (Comms Bio, 2022); BioMuse-X for bioinspired materials (2022–2025)",
  },
  {
    number: "02",
    title: "Knowledge Infrastructure & Digital Ecosystems",
    type: "Overlap" as const,
    color: COLORS.data,
    // TODO(image): digital_moths.png is portrait (941×1672), so the 16:7 crop keeps
    // only ~25% of its height. Replace with a landscape version of the same subject,
    // or a collection / specimen-drawer / data-visualization shot at ≥1600px wide.
    photo: "/pics/digital_moths.jpg",
    description:
      "Building data infrastructures that connect biological observations, environmental context, and computational models across scales. This includes standardized data collection pipelines and curated biodiversity databases — alongside Mountain Digital Twins (MDT), one of our flagship projects that creates integrated, multi-layer representations of mountain ecosystems by linking biotic and abiotic data. Together, these digital ecosystems enable repeatable analyses, interoperable datasets, and long-term monitoring frameworks supporting both fundamental research and conservation.",
    liu: "GABI-I: Global Ant Biodiversity Informatics (Ecology, 2023)",
    chan: "Climate velocity datasets for global mountains (Nature, 2024)",
  },
  {
    number: "03",
    title: "Conservation & Species Decline",
    type: "Overlap" as const,
    color: COLORS.art,
    photo: "/pics/light_trap.JPG",
    description:
      "Insects and other invertebrates are declining globally, yet causes and trajectories remain poorly resolved. This theme takes a multi-evidence approach, combining population genomics with long-term behavioral and light-trap time series to track changes in abundance, genetic diversity, and community composition. It integrates molecular, observational, and ecological data to disentangle the roles of habitat loss, climate change, and chemical pollution in species decline.",
    liu: "Museum genomics detecting endemic decline (Science, 2025)",
    chan: "Long-term behavioral datasets tracking decline (Proc R Soc B, 2025)",
    tang: "Geo-climatic drivers of Asian horseshoe crab viability (Conservation Letters, 2025)",
  },
  {
    number: "04",
    title: "Evolutionary Biology & Functional Morphology",
    type: "Overlap" as const,
    color: COLORS.art,
    photo: "/pics/20250506_150401.JPG",
    description:
      "Eco-evolutionary perspectives on mutualism and dispersal combined with deep morphological expertise — converging on bioinspiration and understanding how evolved structures inform sustainable design.",
    liu: "Coevolution of mutualisms (PNAS, 2025)",
    chan: "One in five butterfly species sold online (Biological Conservation, 2023)",
  },
  {
    number: "05",
    title: "Climate Change & Mountain Ecosystems",
    type: "Complementary" as const,
    color: COLORS.blue,
    // TODO(image): drought-1.jpg is portrait and only 540px wide, so it is both
    // heavily cropped by the 16:7 frame and soft on high-DPI screens. Replace with a
    // landscape mountain vista, elevational gradient, or climate fieldwork shot at
    // ≥1600px wide. Highest-priority image swap on this page.
    photo: "/pics/drought-1.jpg",
    description:
      "Climate velocity frameworks and environmental variability models applied to biodiversity datasets to predict community turnover under future climate scenarios and mountain ecosystem shifts.",

    chan: "Climate velocity in mountains (Nature, 2024); range size (Science, 2016)",
    lee: "Reactive nitrogen transport in Taiwan mountain forests (Atmos Chem Phys, 2026)",
  },
  {
    number: "06",
    title: "Biosecurity & Invasion Biology",
    type: "Complementary" as const,
    color: COLORS.mech,
    photo: "/pics/ants.JPG",
    description:
      "Monitoring online wildlife trade platforms to quantify the movement of non-native species and assess invasion risk pathways. This work develops surveillance frameworks for detecting high-risk organisms in e-commerce networks before they establish in new environments — combining large-scale data scraping, species identification, and risk modelling.",
    liu: "Monitoring online ant trade reveals high invasion risk (Biological Conservation, 2023)",
    tang: "Origin and global spread of the German cockroach (PNAS, 2024)",
  },
];

// Six flagship publications shown as visual cards in the Overview section.
// Card images crop to aspect-[16/9]; every entry links to its published DOI.
const FEATURED_PUBS = [
  {
    id: "fp1",
    title: "Climate velocities and species tracking in global mountain regions",
    journal: "Nature",
    year: 2024,
    authors: "Chan WP, et al.",
    journalColor: COLORS.mech,
    photo: "/pics/work.JPG",
    url: "https://rdcu.be/fgA5H",
  },
  {
    id: "fp2",
    title: "Genomic signatures indicate biodiversity loss in an endemic island ant fauna",
    journal: "Science",
    year: 2025,
    authors: "Liu C, et al.",
    journalColor: COLORS.mech,
    photo: "/pics/island-ant-communities.jpg",
    url: "https://www.science.org/doi/abs/10.1126/science.ads3004",
  },
  {
    id: "fp3",
    title: "Seasonal and daily climate variation have opposite effects on species elevational range size",
    journal: "Science",
    year: 2016,
    authors: "Chan WP, et al.",
    journalColor: COLORS.mech,
    photo: "/pics/rng_sz-2.jpg",
    url: "https://www.science.org/doi/abs/10.1126/science.aab4119",
  },
  {
    id: "fp4",
    title: "Partner dependency alters patterns of coevolutionary selection in mutualisms",
    journal: "PNAS",
    year: 2025,
    authors: "Vidal MC, Liu C, et al.",
    journalColor: COLORS.mech,
    photo: "/pics/pnas.2424983122fig01.jpg",
    url: "https://www.pnas.org/doi/abs/10.1073/pnas.2424983122",
  },
  {
    id: "fp6",
    title: "A high-throughput multispectral imaging system for museum specimens",
    journal: "Communications Biology",
    year: 2022,
    authors: "Chan WP, et al.",
    journalColor: COLORS.mech,
    photo: "/pics/high-throughput_system-1.png",
    url: "https://rdcu.be/fgA9y",
  },
  {
    id: "fp5",
    title: "GABI-I: The global ant biodiversity informatics-island database",
    journal: "Ecology",
    year: 2023,
    authors: "Liu C, et al.",
    journalColor: COLORS.mech,
    photo: "/pics/okinawa-5.jpg",
    url: "https://esajournals.onlinelibrary.wiley.com/share/AQSJAPSWMEXFGWHFTNW7?target=10.1002/ecy.3969",
  },

];

const PUBLICATIONS: Array<{
  year: number;
  entries: Array<{ id: number; authors: string; title: string; journal: string; bold: string }>;
}> = [
  {
    year: 2026,
    entries: [
      {
        id: 1,
        authors: "Katzke J, …, Liu C, et al.",
        title: "High-throughput phenomics of global ant biodiversity",
        journal: "Nature Methods",
        bold: "Liu C",
      },
      {
        id: 2,
        authors: "Lee WC, et al.",
        title: "Size-resolved isotope analysis reveals anthropogenic reactive nitrogen transport and transformation in Taiwan mountain forests: A case study",
        journal: "Atmospheric Chemistry and Physics",
        bold: "Lee WC",
      },
    ],
  },
  {
    year: 2025,
    entries: [
      {
        id: 3,
        authors: "Liu C, et al.",
        title: "Genomic signatures indicate massive decline of endemic island insects",
        journal: "Science",
        bold: "Liu C",
      },
      {
        id: 4,
        authors: "Vidal MC, Liu C, et al.",
        title: "Partner dependency alters patterns of coevolutionary selection in mutualisms",
        journal: "PNAS",
        bold: "Liu C",
      },
      {
        id: 5,
        authors: "Liu C & Vidal MC",
        title: "Dispersal promotes stability of exploited mutualisms",
        journal: "ISME Journal",
        bold: "Liu C",
      },
      {
        id: 6,
        authors: "Chan WP, et al.",
        title: "Historical behavioural data disentangle evolutionary and environmental drivers of recent declines in insect attraction to light",
        journal: "Proceedings of the Royal Society B",
        bold: "Chan WP",
      },
      {
        id: 7,
        authors: "Lin PA, Chan WP (co-first), et al.",
        title: "Coevolution of Lepidoptera and their host plants: The salient aroma hypothesis",
        journal: "Proceedings of the Royal Society B",
        bold: "Chan WP",
      },
      {
        id: 8,
        authors: "Tang Q, et al.",
        title: "Evolution and viability of Asian horseshoe crabs appear tightly linked to geo-climatic dynamics in the Sunda Shelf",
        journal: "Conservation Letters",
        bold: "Tang Q",
      },
    ],
  },
  {
    year: 2024,
    entries: [
      {
        id: 9,
        authors: "Chan WP, et al.",
        title: "Climate velocities and species tracking in global mountain regions",
        journal: "Nature",
        bold: "Chan WP",
      },
      {
        id: 10,
        authors: "Tang Q, et al.",
        title: "Solving the 250-year-old mystery of the origin and global spread of the German cockroach",
        journal: "PNAS",
        bold: "Tang Q",
      },
    ],
  },
  {
    year: 2023,
    entries: [
      {
        id: 11,
        authors: "Liu C, et al.",
        title: "GABI-I: Global ant biodiversity informatics",
        journal: "Ecology",
        bold: "Liu C",
      },
      {
        id: 12,
        authors: "Wang Z, …, Liu C, et al.",
        title: "Monitoring online ant trade reveals high invasion risk",
        journal: "Biological Conservation",
        bold: "Liu C",
      },
      {
        id: 13,
        authors: "Wang Z, Chan WP (co-first), et al.",
        title: "One in five butterfly species sold online across borders",
        journal: "Biological Conservation",
        bold: "Chan WP",
      },
    ],
  },
  {
    year: 2022,
    entries: [
      {
        id: 14,
        authors: "Chan WP, et al.",
        title: "A high-throughput multispectral imaging system for museum specimens",
        journal: "Communications Biology",
        bold: "Chan WP",
      },
    ],
  },
  {
    year: 2016,
    entries: [
      {
        id: 15,
        authors: "Chan WP, et al.",
        title: "Seasonal and daily climate variation have opposite effects on species elevational range size",
        journal: "Science",
        bold: "Chan WP",
      },
    ],
  },
];

// Hidden members (src/content/researchUnit.ts) are filtered out here. The
// publication list is numbered in display order, so hiding leaves no gaps.
const VISIBLE_SCIENTISTS = SCIENTISTS.filter((s) => !isHiddenMember(s.name));
const VISIBLE_PUBLICATIONS = (() => {
  let n = 0;
  return PUBLICATIONS.map((g) => ({
    ...g,
    entries: g.entries.filter((e) => !isHiddenAuthor(e.bold)).map((e) => ({ ...e, num: ++n })),
  })).filter((g) => g.entries.length > 0);
})();

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ResearchView() {
  const [pubsExpanded, setPubsExpanded] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: DARK_BG }}>
      {/* Background grid overlay — identical to main site */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(31,42,51,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,42,51,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(circle at 50% 18%, black 0%, transparent 62%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 18%, black 0%, transparent 62%)",
        }}
      />

      <div className="relative z-10">
        {/* ── Header — same glassmorphism as main site ─────────────────── */}
        <header
          className="sticky top-0 z-50 backdrop-blur-xl"
          style={{ background: "rgba(245,247,246,0.72)", borderBottom: "1px solid rgba(31,42,51,0.08)" }}
        >
          <div className="mx-auto max-w-6xl px-5 py-3 flex items-center justify-between gap-4">
            {/* Logo + title */}
            <div className="flex items-center gap-3 min-w-0">
              <a href="/" className="h-9 w-9 rounded-2xl overflow-hidden shrink-0 hover:opacity-80 transition-opacity">
                <Image src="/logo/SOS-LOGO_v3-icon.svg" alt="SOS Foundation Logo" width={36} height={36} className="h-full w-full object-cover" unoptimized />
              </a>
              <div className="leading-tight">
                <div className="text-m font-semibold" style={{ color: COLORS.ink }}>
                  Sustainability of Sustainability
                </div>
                <div className="hidden sm:block text-xs" style={{ color: "rgba(31,42,51,0.55)" }}>
                  Meaning + Pattern + Mechanism &rarr; Continuity
                </div>
              </div>
            </div>

            {/* Site-wide nav — same items as the home page & blog. The
                Research item is highlighted because this is the current page;
                section links jump back to the home page sections via /#…. */}
            <nav className="hidden md:flex items-center gap-3 text-sm tracking-tight" style={{ color: "rgba(31,42,51,0.75)" }}>
              <a href="/" className="text-m hover:opacity-80">About</a>
              <a href="/#about-meaning" className="text-m hover:opacity-80">Meaning</a>
              <a href="/#about-pattern" className="text-m hover:opacity-80">Pattern</a>
              <a href="/#about-mechanism" className="text-m hover:opacity-80">Mechanism</a>
              <a href="/#about-work" className="text-m hover:opacity-80">Work</a>
              <a href="/research" className="text-m font-semibold" style={{ color: COLORS.blue }}>Research</a>
              <a href="/education" className="text-m hover:opacity-80">Education</a>
              <a href="/blog" className="text-m hover:opacity-80">Blog</a>
              <a href="/#about-involved" className="text-m hover:opacity-80">Join</a>
            </nav>

            {/* Social icons */}
            <div className="hidden md:flex items-center gap-3">
              <a href="https://www.linkedin.com/company/sos-commons/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-xl transition-opacity hover:opacity-80" style={{ color: "#0A66C2" }}><Linkedin size={18} /></a>
              <a href="https://www.instagram.com/sustainability.dialogue/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 rounded-xl transition-opacity hover:opacity-80" style={{ color: "#E1306C" }}><Instagram size={18} /></a>
              <a href="https://www.facebook.com/profile.php?id=61587085297510" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 rounded-xl transition-opacity hover:opacity-80" style={{ color: "#1877F2" }}><Facebook size={18} /></a>
            </div>

            {/* Home link */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a href="/" className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-85 shrink-0" style={{ background: COLORS.blue }}>
                <ArrowLeft size={14} /> Home
              </a>
            </div>

            <MobileNav currentPage="/research" />
          </div>
        </header>

        <main>
          {/* ── Hero ─────────────────────────────────────────────────────── */}
          <section className="relative w-full min-h-[100svh] md:min-h-[100vh] flex items-center justify-center overflow-hidden">
            <Image
              src="/pics/mountains.jpg"
              alt="Mountain landscape representing SOS research field sites"
              fill
              className="object-cover"
              style={{ objectPosition: "center bottom" }}
              priority
            />
            <div className="absolute inset-0" style={{ background: "rgba(8,24,36,0.82)" }} />

            <div className="relative z-10 mx-auto w-full max-w-4xl px-5 text-center -translate-y-6 md:-translate-y-10">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <Image
                  src="/logo/SOS-LOGO_v2-for_SVG.svg"
                  alt="SOS Foundation logo"
                  width={112}
                  height={48}
                  className="mx-auto opacity-100"
                  style={{
                    filter: "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg)",
                  }}
                  unoptimized
                />
                <div className="mt-2 text-xs font-medium tracking-wide" style={{ color: "rgba(255,255,255,0.60)" }}>
                  Sustainability of Sustainability Foundation
                </div>

                <h1 className="mt-8 text-5xl md:text-6xl font-semibold tracking-tight text-white">
                  SOS Research Unit
                </h1>
                <p className="mt-5 text-xl md:text-2xl leading-relaxed" style={{ color: COLORS.mech }}>
                  Translating nature into adaptive futures
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {["SOS Foundation", `${UNIT_TOTALS.publications} Publications`, `${UNIT_TOTALS.citations} Citations`].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => scrollToId("directors")}
                    className="inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 cursor-pointer hover:scale-105 hover:brightness-110 active:scale-[0.97]"
                    style={{ background: COLORS.blue }}
                  >
                    Meet the Directors <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => scrollToId("publications")}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 cursor-pointer hover:scale-105 hover:bg-white/10 active:scale-[0.97] backdrop-blur-sm"
                  >
                    View Publications
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── Overview ─────────────────────────────────────────────────── */}
          <section id="overview" className="mx-auto max-w-6xl px-5 pt-8 pb-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Main text card — full width */}
              <div
                className="rounded-3xl border p-6 md:p-10"
                style={{ borderColor: "rgba(31,42,51,0.10)", background: "rgba(245,247,246,0.92)" }}
              >
                <Pill label="Overview" color={COLORS.blue} />
                <h2 className="mt-4 text-2xl md:text-3xl font-semibold" style={{ color: COLORS.ink }}>
                  Who we are
                </h2>
                <p className="mt-4 text-base md:text-lg leading-relaxed" style={{ color: "rgba(31,42,51,0.78)" }}>
                  The Research Unit of the Sustainability of Sustainability Foundation (SOS) is co-directed by Cong Liu and Wei-Ping Chan, two <strong className="font-semibold" style={{ color: COLORS.ink }}>interdisciplinary scientists</strong> working across <strong className="font-semibold" style={{ color: COLORS.ink }}>ecology, evolutionary biology, data science, and artificial intelligence</strong>.
                </p>
                <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(31,42,51,0.72)" }}>
                  The unit focuses on translating biological, computational, and social systems to enable more <strong className="font-semibold" style={{ color: COLORS.ink }}>adaptive and resilient approaches to sustainability</strong>. Rather than optimizing for fixed outcomes, its research explores how knowledge from natural systems can be structured, interpreted, and <strong className="font-semibold" style={{ color: COLORS.ink }}>applied across domains under conditions of uncertainty</strong>.
                </p>
                <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(31,42,51,0.72)" }}>
                  To support this, the unit develops <strong className="font-semibold" style={{ color: COLORS.ink }}>integrated pipelines</strong> that combine diverse hardware systems, data acquisition processes, and machine learning methods to capture and analyze nature at scale. These workflows span data collection through automated analysis, forming the foundation for <strong className="font-semibold" style={{ color: COLORS.ink }}>phenomics and large-scale nature digitization</strong>.
                </p>
                <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(31,42,51,0.72)" }}>
                  By linking physical environments, data infrastructure, and analytical models, the unit works to transform nature collections and field observations into <strong className="font-semibold" style={{ color: COLORS.ink }}>structured, accessible knowledge</strong>. This enables new forms of cross-domain application: <strong className="font-semibold" style={{ color: COLORS.ink }}>conservation, bioinspired design</strong>, and beyond.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Internet of Bioinspiration (IoBI)", "Mountain Digital Twins (MDT)"].map((proj) => (
                    <span
                      key={proj}
                      className="rounded-full border px-3 py-1 text-xs font-medium"
                      style={{ borderColor: "rgba(47,93,138,0.28)", color: COLORS.blue, background: "rgba(47,93,138,0.06)" }}
                    >
                      {proj}
                    </span>
                  ))}
                </div>
              </div>

              {/* Featured publications — 6 flagship papers */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {FEATURED_PUBS.map((pub) => (
                  <a
                    key={pub.id}
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-3xl overflow-hidden border flex flex-col group transition-opacity hover:opacity-90"
                    style={{ borderColor: "rgba(255,255,255,0.06)" }}
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/9] overflow-hidden shrink-0">
                      <Image
                        src={pub.photo}
                        alt={pub.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: "linear-gradient(180deg, rgba(8,24,36,0.10) 0%, rgba(8,24,36,0.75) 100%)" }}
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className="rounded-full px-2.5 py-1 text-[10px] font-semibold"
                          style={{ background: "rgba(8,24,36,0.80)", color: pub.journalColor, backdropFilter: "blur(4px)" }}
                        >
                          {pub.journal} · {pub.year}
                        </span>
                      </div>
                    </div>
                    {/* Content */}
                    <div
                      className="p-4 flex flex-col gap-2 flex-1"
                      style={{ background: "rgba(31,42,51,0.92)" }}
                    >
                      <div className="text-xs font-semibold text-white leading-snug">{pub.title}</div>
                      <div className="text-[11px] text-white/45">{pub.authors}</div>
                      <div
                        className="mt-auto flex items-center gap-1 text-[11px] font-medium"
                        style={{ color: pub.journalColor }}
                      >
                        Read paper <ExternalLink size={10} />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
              {/* Photo strip */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    src: "/pics/borneo-2.jpg",
                    label: "Field work",
                  },
                  {
                    src: "/pics/DSC_1037.JPG",
                    label: "Lab work",
                  },
                  {
                    src: "/pics/high-school_talk.jpg",
                    label: "Education & outreach",
                  },
                ].map((img) => (
                  <div
                    key={img.src}
                    className="relative rounded-2xl overflow-hidden aspect-[3/2]"
                  >
                    <Image
                      src={img.src}
                      alt={img.label}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "rgba(8,24,36,0.42)" }}
                    />
                    <div className="absolute bottom-3 left-4 text-sm font-medium text-white/80">
                      {img.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Divider */}
          <div className="mx-auto max-w-6xl px-5">
            <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* ── Directors ────────────────────────────────────────────────── */}
          <section id="directors" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Pill label="Research Directors" color={COLORS.data} />
              <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-white">
                Meet the Research Directors
              </h2>
              <p className="mt-3 text-base" style={{ color: "rgba(255,255,255,0.55)" }}>
                Overlapping yet complementary — spanning hardware, field collection, lab work, software development, AI-driven analysis, and real-world application.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {DIRECTORS.map((d, i) => (
                <motion.div
                  key={d.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.12 }}
                  className="rounded-3xl overflow-hidden border flex flex-col"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                >
                  {/* Portrait photo */}
                  <div className="relative aspect-[3/4] overflow-hidden shrink-0">
                    <Image
                      src={d.photo}
                      alt={d.photoAlt}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(8,24,36,0.0) 40%, rgba(8,24,36,0.92) 100%)",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                      <div className="text-2xl font-semibold text-white">{d.name}</div>
                      <div className="text-sm mt-1 font-medium" style={{ color: COLORS.gold }}>
                        {d.title}
                      </div>
                      <div className="text-xs mt-0.5 text-white/55">{d.affiliation}</div>
                    </div>
                  </div>

                  {/* Minimal content */}
                  <div
                    className="p-5 md:p-6 flex flex-col gap-4"
                    style={{ background: "rgba(31,42,51,0.92)" }}
                  >
                    {/* Research focus tags */}
                    <div>
                      <div className="text-[10px] font-medium tracking-wide text-white/40 uppercase mb-2">
                        Research focus
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {d.themes.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border px-2.5 py-1 text-[11px] text-white/70"
                            style={{
                              borderColor: "rgba(255,255,255,0.10)",
                              background: "rgba(255,255,255,0.04)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <a
                      href={d.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 self-start"
                      style={{ background: COLORS.blue }}
                    >
                      Personal Website <ExternalLink size={13} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact e-mail for the Research Unit */}
            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
              <Mail size={15} style={{ color: COLORS.gold }} />
              <span>Contact:</span>
              <a
                href="mailto:research@sos-network.org"
                className="font-medium underline-offset-4 hover:underline"
                style={{ color: COLORS.gold }}
              >
                research@sos-network.org
              </a>
            </div>
          </section>

          {/* Divider */}
          <div className="mx-auto max-w-6xl px-5">
            <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* ── Research Scientists ──────────────────────────────────────── */}
          {/* Deliberately laid out as one horizontal card per row, so it scales evenly
              whether there is 1 member or 10; adding a member only means editing the
              SCIENTISTS array above — this JSX stays untouched. */}
          <section id="scientists" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Pill label="Research Scientists" color={COLORS.green} />
              <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-white">
                Meet the Research Scientists
              </h2>
              <p className="mt-3 text-base" style={{ color: "rgba(255,255,255,0.55)" }}>
                {isHiddenMember("Qian Tang")
                  ? "Specialists who extend the unit into new domains, from atmospheric chemistry to the environmental signals that shape ecological systems."
                  : "Specialists who extend the unit into new domains, from atmospheric chemistry and the environmental signals that shape ecological systems to the genomics and evolution of insects."}
              </p>
            </motion.div>

            <div className="mt-10 space-y-6">
              {VISIBLE_SCIENTISTS.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: (i % 3) * 0.1 }}
                  className="rounded-3xl overflow-hidden border flex flex-col sm:flex-row"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                >
                  {/* Portrait photo — a banner on top for mobile, a vertical left column on desktop */}
                  <div className="relative shrink-0 aspect-[3/4] sm:aspect-auto sm:w-56 md:w-64 overflow-hidden">
                    <Image
                      src={s.photo}
                      alt={s.photoAlt}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 256px"
                    />
                    <div
                      className="absolute inset-0 sm:hidden"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(8,24,36,0.0) 45%, rgba(8,24,36,0.92) 100%)",
                      }}
                    />
                    <div
                      className="absolute inset-y-0 right-0 w-16 hidden sm:block"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(31,42,51,0.0) 0%, rgba(31,42,51,0.92) 100%)",
                      }}
                    />
                    {/* Mobile overlays the name on the photo; desktop leaves it to the content column */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:hidden">
                      <div className="text-2xl font-semibold text-white">{s.name}</div>
                      <div className="text-sm mt-1 font-medium" style={{ color: COLORS.gold }}>
                        {s.title}
                      </div>
                      <div className="text-xs mt-0.5 text-white/55">{s.affiliation}</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className="p-5 md:p-7 flex flex-col gap-5 flex-1"
                    style={{ background: "rgba(31,42,51,0.92)" }}
                  >
                    <div className="hidden sm:block">
                      <div className="text-2xl font-semibold text-white">{s.name}</div>
                      <div className="text-sm mt-1 font-medium" style={{ color: COLORS.gold }}>
                        {s.title}
                      </div>
                      <div className="text-xs mt-0.5 text-white/55">{s.affiliation}</div>
                    </div>

                    <div
                      className="text-[11px] font-medium tracking-wide uppercase"
                      style={{ color: s.accentColor }}
                    >
                      {s.role}
                    </div>

                    <p className="text-sm leading-relaxed text-white/65">{s.bio}</p>

                    {/* Research focus tags */}
                    {s.themes.length > 0 && (
                      <div>
                        <div className="text-[10px] font-medium tracking-wide text-white/40 uppercase mb-2">
                          Research focus
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {s.themes.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border px-2.5 py-1 text-[11px] text-white/70"
                              style={{
                                borderColor: "rgba(255,255,255,0.10)",
                                background: "rgba(255,255,255,0.04)",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Education */}
                    {s.education.length > 0 && (
                      <div
                        className="pt-4 border-t"
                        style={{ borderColor: "rgba(255,255,255,0.06)" }}
                      >
                        <div className="text-[10px] font-medium tracking-wide text-white/40 uppercase mb-3">
                          Education
                        </div>
                        <div className="space-y-2.5">
                          {s.education.map((e) => (
                            <div key={e.degree} className="flex items-start gap-3">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                                style={{ background: s.accentColor }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-medium text-white/80 leading-snug">
                                  {e.degree}
                                </div>
                                <div className="text-[11px] text-white/50 leading-snug">
                                  {e.institution}
                                </div>
                              </div>
                              <span className="text-[11px] text-white/40 shrink-0 tabular-nums">
                                {e.years}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* External links — first one solid, the rest outlined */}
                    {s.links.length > 0 && (
                      <div className="flex flex-wrap gap-3">
                        {s.links.map((link, li) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              li === 0
                                ? "inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80"
                                : "inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80"
                            }
                            style={li === 0 ? { background: COLORS.blue } : undefined}
                          >
                            {link.label} <ExternalLink size={13} />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="mx-auto max-w-6xl px-5">
            <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* ── Research Themes ──────────────────────────────────────────── */}
          <section id="themes" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 flex-wrap"
            >
              <div>
                <Pill label="7 Research Themes" color={COLORS.mech} />
                <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-white">What we study</h2>
                <p className="mt-3 text-base" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Four overlapping themes where both directors contribute, and three complementary areas.
                </p>
              </div>
              {/* Legend */}
              <div className="flex gap-3 shrink-0">
                {[
                  { label: "Overlap", color: COLORS.data },
                  { label: "Complementary", color: COLORS.blue },
                ].map((leg) => (
                  <span
                    key={leg.label}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs text-white/60"
                    style={{ borderColor: "rgba(255,255,255,0.10)" }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ background: leg.color }}
                    />
                    {leg.label}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {THEMES.map((theme, i) => (
                <motion.div
                  key={theme.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: (i % 3) * 0.08 }}
                  className="rounded-3xl overflow-hidden border flex flex-col"
                  style={{
                    borderColor: "rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Photo header */}
                  <div className="relative aspect-[16/7] overflow-hidden shrink-0">
                    <Image
                      src={theme.photo}
                      alt={theme.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(8,24,36,0.15) 0%, rgba(8,24,36,0.80) 100%)",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between gap-2">
                      <div
                        className="text-3xl font-semibold leading-none"
                        style={{ color: theme.color, opacity: 0.55 }}
                      >
                        {theme.number}
                      </div>
                      <span
                        className="rounded-full px-2.5 py-1 text-[10px] font-medium shrink-0"
                        style={{ background: "rgba(8,24,36,0.80)", color: theme.color, backdropFilter: "blur(4px)" }}
                      >
                        {theme.type}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className="p-5 flex flex-col gap-4 flex-1"
                    style={{ background: "rgba(31,42,51,0.92)" }}
                  >
                    <h3 className="text-base font-semibold leading-snug text-white">{theme.title}</h3>
                    <p className="text-sm leading-relaxed text-white/60 flex-1">{theme.description}</p>

                    {/* Contributions */}
                    <div
                      className="pt-4 border-t space-y-1.5"
                      style={{ borderColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div className="text-[10px] font-medium tracking-wide text-white/30 uppercase mb-2">
                        Contributions
                      </div>
                      {theme.liu && !isHiddenThemeKey("liu") && (
                        <div className="flex items-start gap-2">
                          <span
                            className="text-[10px] font-semibold shrink-0 mt-0.5 w-7"
                            style={{ color: COLORS.data }}
                          >
                            Liu
                          </span>
                          <span className="text-xs text-white/55 leading-snug">{theme.liu}</span>
                        </div>
                      )}
                      {theme.chan && !isHiddenThemeKey("chan") && (
                        <div className="flex items-start gap-2">
                          <span
                            className="text-[10px] font-semibold shrink-0 mt-0.5 w-7"
                            style={{ color: COLORS.art }}
                          >
                            Chan
                          </span>
                          <span className="text-xs text-white/55 leading-snug">{theme.chan}</span>
                        </div>
                      )}
                      {theme.tang && !isHiddenThemeKey("tang") && (
                        <div className="flex items-start gap-2">
                          <span
                            className="text-[10px] font-semibold shrink-0 mt-0.5 w-7"
                            style={{ color: COLORS.blue }}
                          >
                            Tang
                          </span>
                          <span className="text-xs text-white/55 leading-snug">{theme.tang}</span>
                        </div>
                      )}
                      {theme.lee && !isHiddenThemeKey("lee") && (
                        <div className="flex items-start gap-2">
                          <span
                            className="text-[10px] font-semibold shrink-0 mt-0.5 w-7"
                            style={{ color: COLORS.green }}
                          >
                            Lee
                          </span>
                          <span className="text-xs text-white/55 leading-snug">{theme.lee}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="mx-auto max-w-6xl px-5">
            <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* ── Map of the Unknown ───────────────────────────────────────── */}
          <section id="map-of-the-unknown" className="mx-auto max-w-6xl px-5 py-20 md:py-28 scroll-mt-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Pill label="Open Research Platform" color={COLORS.mech} />
              <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-white">Map of the Unknown</h2>
              <p className="mt-4 max-w-3xl text-lg md:text-xl leading-relaxed" style={{ color: COLORS.mech }}>
                A shared map of what we do not yet understand, and where discovery can begin.
              </p>

              <div className="relative mt-10 overflow-hidden rounded-3xl border aspect-[16/10] md:aspect-[21/9]" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <Image
                  src="/pics/discovery_commons.png"
                  alt="Contributors from many backgrounds, from field naturalists and students to lab scientists and artisans, working on shared questions"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "center 40%" }}
                  sizes="(max-width: 1152px) 100vw, 1152px"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,24,36,0) 60%, rgba(8,24,36,0.55) 100%)" }} />
              </div>
            </motion.div>

            <div className="mt-10 md:mt-14 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
              <motion.div
                className="md:col-span-5"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <p className="text-base md:text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.80)" }}>
                  Map of the Unknown is an open research platform where a thoughtful question earns the same credit as a published result.
                </p>
                <p className="mt-4 text-sm md:text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                  It welcomes contributors across all backgrounds and education levels, from field naturalists and amateur astronomers to theoretical physicists and humanities scholars. Unlike platforms that only collect data, here insights carry independent value and can lead to academic collaboration.
                </p>

                {/* How a thread grows */}
                <div className="mt-8 rounded-3xl border p-5 md:p-6" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(31,42,51,0.92)" }}>
                  <div className="text-[10px] font-medium tracking-wide uppercase text-white/40 mb-3">How a thread grows</div>
                  <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
                    {MAP_OF_THE_UNKNOWN.stages.map((stage, i) => (
                      <li key={stage} className="flex items-center gap-1.5">
                        <span className="rounded-full border px-2.5 py-1 text-xs text-white/80" style={{ borderColor: i === MAP_OF_THE_UNKNOWN.stages.length - 1 ? `${COLORS.mech}80` : "rgba(255,255,255,0.12)", color: i === MAP_OF_THE_UNKNOWN.stages.length - 1 ? COLORS.mech : undefined }}>
                          {stage}
                        </span>
                        {i < MAP_OF_THE_UNKNOWN.stages.length - 1 && <ArrowRight size={12} className="text-white/30" aria-hidden />}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>

              <div className="md:col-span-7">
                <div className="space-y-4">
                  {MAP_OF_THE_UNKNOWN.features.map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
                      className="rounded-3xl border p-5 md:p-6 flex gap-4"
                      style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)" }}
                    >
                      <div className="text-2xl font-semibold leading-none shrink-0 w-8" style={{ color: COLORS.mech, opacity: 0.6 }}>0{i + 1}</div>
                      <div>
                        <h3 className="text-base font-semibold text-white">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/60">{f.body}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={MAP_OF_THE_UNKNOWN.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-85"
                    style={{ background: COLORS.blue }}
                  >
                    Explore Map of the Unknown <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <span className="text-xs text-white/40">Operated by SOS Foundation</span>
                </div>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="mx-auto max-w-6xl px-5">
            <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* ── Publications ─────────────────────────────────────────────── */}
          <section id="publications" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Pill label="Selected Publications" color={COLORS.gold} />
              <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-white">
                Publication record
              </h2>
              <p className="mt-3 text-base" style={{ color: "rgba(255,255,255,0.55)" }}>
                Research Unit members appear in bold. Full lists on personal websites.
              </p>
            </motion.div>

            {(() => {
              const HIGHLIGHT_JOURNALS = new Set(["Nature", "Science", "Nature Methods", "PNAS", "Communications Biology"]);
              const JOURNAL_COLOR: Record<string, string> = {
                "Nature": COLORS.data,
                "Science": COLORS.data,
                "Nature Methods": COLORS.data,
                "PNAS": COLORS.data,
                "Communications Biology": COLORS.data,
              };
              const allPubs = VISIBLE_PUBLICATIONS.flatMap((g) =>
                g.entries.map((e) => ({ ...e, year: g.year }))
              );
              const highlighted = allPubs.filter((p) => HIGHLIGHT_JOURNALS.has(p.journal));
              const total = allPubs.length;

              return (
                <div
                  className="mt-10 rounded-3xl border p-6 md:p-8"
                  style={{ borderColor: "rgba(31,42,51,0.10)", background: "rgba(245,247,246,0.92)" }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {pubsExpanded ? (
                      <motion.div
                        key="full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                      >
                        {VISIBLE_PUBLICATIONS.map((group, gi) => (
                          <div
                            key={group.year}
                            className={gi > 0 ? "mt-8 pt-8 border-t" : ""}
                            style={{ borderColor: "rgba(31,42,51,0.08)" }}
                          >
                            <div
                              className="inline-block rounded-full px-3 py-1 text-xs font-semibold mb-4"
                              style={{ background: `${COLORS.blue}14`, color: COLORS.blue }}
                            >
                              {group.year}
                            </div>
                            <ol className="space-y-4">
                              {group.entries.map((pub) => (
                                <li key={pub.id} className="flex gap-4 items-start">
                                  <span
                                    className="text-xs font-medium shrink-0 mt-0.5 w-5 text-right tabular-nums"
                                    style={{ color: "rgba(31,42,51,0.30)" }}
                                  >
                                    {pub.num}.
                                  </span>
                                  <div
                                    className="text-sm leading-relaxed"
                                    style={{ color: "rgba(31,42,51,0.78)" }}
                                    dangerouslySetInnerHTML={{
                                      __html:
                                        pub.authors.replace(
                                          new RegExp(pub.bold.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
                                          `<strong style="color:${COLORS.ink};font-weight:600">${pub.bold}</strong>`
                                        ) +
                                        ` (${group.year}). ${pub.title}. <em style="color:${COLORS.blue}">${pub.journal}</em>.`,
                                    }}
                                  />
                                </li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.ol
                        key="highlighted"
                        className="space-y-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                      >
                        {highlighted.map((pub) => {
                          const jColor = JOURNAL_COLOR[pub.journal] ?? COLORS.blue;
                          return (
                            <li key={pub.id} className="flex items-start gap-3">
                              <span
                                className="shrink-0 mt-0.5 rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-center"
                                style={{ background: `${jColor}18`, color: jColor, minWidth: "9.5rem" }}
                              >
                                {pub.journal}
                              </span>
                              <div
                                className="text-sm leading-relaxed"
                                style={{ color: "rgba(31,42,51,0.78)" }}
                                dangerouslySetInnerHTML={{
                                  __html:
                                    pub.authors.replace(
                                      new RegExp(pub.bold.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
                                      `<strong style="color:${COLORS.ink};font-weight:600">${pub.bold}</strong>`
                                    ) + ` (${pub.year}). ${pub.title}.`,
                                }}
                              />
                            </li>
                          );
                        })}
                      </motion.ol>
                    )}
                  </AnimatePresence>

                  <div
                    className="mt-5 pt-4 border-t flex items-center justify-between gap-3 flex-wrap"
                    style={{ borderColor: "rgba(31,42,51,0.08)" }}
                  >
                    <span className="text-xs" style={{ color: "rgba(31,42,51,0.40)" }}>
                      {pubsExpanded
                        ? `${total} publications total · all journals`
                        : `Showing ${highlighted.length} of ${total} · highlighted journals only`}
                    </span>
                    <button
                      onClick={() => setPubsExpanded((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
                      style={{ background: `${COLORS.blue}14`, color: COLORS.blue }}
                    >
                      {pubsExpanded ? "Collapse" : "Show full list"}
                      <motion.span
                        animate={{ rotate: pubsExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="inline-block leading-none text-xs"
                      >
                        ↓
                      </motion.span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </section>

          {/* Divider */}
          <div className="mx-auto max-w-6xl px-5">
            <div className="h-px w-full" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* ── Contact ──────────────────────────────────────────────────── */}
          <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Pill label="Contact" color={COLORS.art} />
              <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-white">
                Prospective Students &amp; Collaborators
              </h2>
              <p className="mt-3 text-base" style={{ color: "rgba(255,255,255,0.55)" }}>
                We welcome inquiries from students and researchers at all career stages.
              </p>
            </motion.div>

            {/* SOS CTA card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-10 rounded-3xl border p-6 md:p-10 flex flex-col md:flex-row gap-8 md:items-start"
              style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(31,42,51,0.92)" }}
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="h-10 w-10 rounded-2xl overflow-hidden shrink-0">
                  <Image src="/logo/SOS-LOGO_v3-icon.svg" alt="SOS Foundation Logo" width={40} height={40} className="h-full w-full object-cover" unoptimized />
                </div>
                <div className="flex-1">
                  <div className="text-base font-semibold text-white">SOS Research Unit</div>
                  <div className="text-xs text-white/45 mt-0.5">Sustainability of Sustainability Foundation</div>
                  <p className="mt-3 text-sm text-white/65 leading-relaxed">
                    We are open to collaboration with students and researchers interested in biodiversity
                    informatics, digitization, climate–biodiversity dynamics, evolutionary
                    morphology, and bioinspiration. Inquiries are welcome at all career stages —
                    from middle and high school through undergraduate, graduate, and postdoctoral.
                  </p>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">
                    Please reach out through the SOS Foundation main site, or directly through the
                    personal websites of the Research Directors.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href="/"
                      className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80"
                      style={{ background: COLORS.blue }}
                    >
                      SOS Foundation <ArrowRight size={13} />
                    </a>
                    {/* {DIRECTORS.map((d) => (
                      <a
                        key={d.name}
                        href={d.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80"
                      >
                        {d.name.split(" ")[0]}&apos;s website <ExternalLink size={13} />
                      </a>
                    ))} */}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Funding programs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-8"
            >
              <div className="text-sm font-medium text-white/50 mb-4 uppercase tracking-wide text-xs">
                Relevant funding programs
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  {
                    flag: "🇺🇸",
                    agency: "NSF",
                    full: "National Science Foundation",
                    country: "USA",
                    programs: "BIO, DEB, IOS, OISE",
                    url: "https://www.nsf.gov",
                  },
                  {
                    flag: "🇹🇼",
                    agency: "NSTC",
                    full: "National Science and Technology Council",
                    country: "Taiwan",
                    programs: "Postdoctoral Fellowships, Young Scholar",
                    url: "https://www.nstc.gov.tw",
                  },
                  {
                    flag: "🇯🇵",
                    agency: "JSPS",
                    full: "Japan Society for the Promotion of Science",
                    country: "Japan",
                    programs: "Postdoctoral Fellowships for Research in Japan",
                    url: "https://www.jsps.go.jp/english",
                  },
                  {
                    flag: "🇬🇧",
                    agency: "UKRI / BBSRC",
                    full: "UK Research and Innovation",
                    country: "United Kingdom",
                    programs: "Discovery Fellowships, Responsive Mode",
                    url: "https://www.ukri.org",
                  },
                  {
                    flag: "🇪🇺",
                    agency: "Horizon Europe",
                    full: "Marie Skłodowska-Curie Actions",
                    country: "European Union",
                    programs: "MSCA Postdoctoral Fellowships, ERC",
                    url: "https://marie-sklodowska-curie-actions.ec.europa.eu",
                  },
                  {
                    flag: "🇦🇺",
                    agency: "ARC",
                    full: "Australian Research Council",
                    country: "Australia",
                    programs: "DECRA, Discovery Early Career",
                    url: "https://www.arc.gov.au",
                  },
                ].map((f) => (
                  <a
                    key={f.agency}
                    href={f.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border p-4 flex flex-col gap-2 transition-opacity hover:opacity-80"
                    style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(31,42,51,0.60)" }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg leading-none" style={{ color: "#7DD3FC" }}>{f.flag}</span>
                      <div>
                        <div className="text-sm font-semibold text-white">{f.agency}</div>
                        <div className="text-[10px] text-white/65">{f.country}</div>
                      </div>
                    </div>
                    <div className="text-[11px] text-white/70 leading-snug">{f.full}</div>
                    <div className="text-[11px] text-white/55 leading-snug">{f.programs}</div>
                  </a>
                ))}
              </div>
            </motion.div>
          </section>
        </main>

        {/* Footer — same structure as main site footer */}
        <footer className="border-t" style={{ borderColor: "rgba(31,42,51,0.10)" }}>
          <div className="mx-auto max-w-6xl px-5 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <div>
              <div className="text-sm font-semibold" style={{ color: COLORS.bg }}>
                Sustainability of Sustainability
              </div>
              <div className="mt-1 text-xs" style={{ color: COLORS.bg }}>
                Meaning + Pattern + Mechanism &rarr; Continuity
              </div>
            </div>
            <a
              href="/"
              className="text-xs hover:opacity-80 transition-opacity self-start md:self-auto"
              style={{ color: COLORS.bg }}
            >
              ← Back to SOS Foundation
            </a>
            <div className="text-xs" style={{ color: COLORS.bg }}>
              © {new Date().getFullYear()} Sustainability of Sustainability
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
