// ─── SOS Research Unit: hidden members and unit totals ───────────────────────
// Shared by the Research page (ResearchView) and the home page (AboutView).

// Members whose data stays in the code but is not rendered anywhere: their
// card, their Publication record entries, their theme contributions, and
// their share of the unit totals. To show a member again, delete their line.
//   name     — must match the card's `name` in SCIENTISTS / DIRECTORS
//   pubName  — the `bold` value on their PUBLICATIONS entries
//   themeKey — the key of their line in THEMES contributions
export const HIDDEN_MEMBERS: Array<{ name: string; pubName: string; themeKey: string }> = [
  { name: "Qian Tang", pubName: "Tang Q", themeKey: "tang" }, // hidden 2026-11-29 at Ping's request
];

export const isHiddenMember = (name: string) => HIDDEN_MEMBERS.some((m) => m.name === name);
export const isHiddenAuthor = (pubName: string) => HIDDEN_MEMBERS.some((m) => m.pubName === pubName);
export const isHiddenThemeKey = (key: string) => HIDDEN_MEMBERS.some((m) => m.themeKey === key);

// Publications and citations per member, summed for the "65+ Publications /
// 2,200+ Citations" badges. Add a row for every new member. Sources and dates
// are in src/components/research/README_AI.md §3.6.
const MEMBER_TALLY = [
  { name: "Cong Liu", publications: 34, citations: 836 },
  { name: "Wei-Ping Chan", publications: 6, citations: 630 },
  { name: "Wen-Chien Lee", publications: 8, citations: 136 },
  { name: "Qian Tang", publications: 20, citations: 640 },
];

const visibleTally = MEMBER_TALLY.filter((m) => !isHiddenMember(m.name));
const sum = (key: "publications" | "citations") => visibleTally.reduce((n, m) => n + m[key], 0);
// Round down to a "+" figure: 68 → "65+", 2,242 → "2,200+".
const floorPlus = (n: number, step: number) => `${(Math.floor(n / step) * step).toLocaleString("en-US")}+`;

export const UNIT_TOTALS = {
  publications: floorPlus(sum("publications"), 5),
  citations: floorPlus(sum("citations"), 100),
};
