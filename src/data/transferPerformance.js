// Each route lists its mobile result first, followed by desktop.
export const performanceAudits = [
  {
    name: "Homepage",
    path: "/",
    scores: [
      { score: 94, lcp: "2.41 s", tbt: "216 ms", cls: "0" },
      { score: 100, lcp: "0.54 s", tbt: "0 ms", cls: "0" },
    ],
  },
  {
    name: "Premier League",
    path: "/leagues/premier-league",
    scores: [
      { score: 94, lcp: "2.13 s", tbt: "262 ms", cls: "0" },
      { score: 100, lcp: "0.50 s", tbt: "0 ms", cls: "0" },
    ],
  },
  {
    name: "Liverpool FC",
    path: "/clubs/liverpool-fc-31",
    scores: [
      { score: 98, lcp: "1.97 s", tbt: "103 ms", cls: "0" },
      { score: 100, lcp: "0.51 s", tbt: "0 ms", cls: "0" },
    ],
  },
  {
    name: "Alexis Mac Allister",
    path: "/players/alexis-mac-allister-534033",
    scores: [
      { score: 99, lcp: "1.96 s", tbt: "91 ms", cls: "0" },
      { score: 100, lcp: "0.50 s", tbt: "0 ms", cls: "0" },
    ],
  },
];
