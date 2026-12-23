// Every fact shown on the site lives here. Edit this file to update the site.
// Sources: CV (Dec 2026), "Weird Experiments & Achievements" outcomes doc,
// and the Emergent Ventures draft. Where those disagreed, the CV wins.

export const links = {
  email: "adityavg1005@gmail.com",
  x: "https://x.com/NotElonYet",
  xHandle: "@NotElonYet",
  linkedin: "https://www.linkedin.com/in/aditya-gayakwad-ba993026a/",
  github: "https://github.com/aditya10avg",
  instagram: "https://www.instagram.com/adiitya_g10/",
  growsta: "https://promptlanex.com/",
};

export const pastList: string[] = [
  "Sent 12,504 LinkedIn connection requests across four workspaces in eight months and turned them into 289 interested leads, without a single InMail.",
  "Wrote 184 cold emails by hand and got replies from people at Uber, Google, Disney, Accenture and JPMorgan.",
  "Cold-emailed the director of Harvard's Venture Tech Summer Program in 12th grade and got in on a 100% scholarship.",
  "Shipped two products in 8 days each and onboarded about 35 startups across them in their first months.",
  "Signed two paying clients for Growsta before the product existed.",
];

export type FunnelStep = { label: string; value: number; note?: string };

export const funnel: FunnelStep[] = [
  { label: "Connection requests sent", value: 12504 },
  { label: "Accepted", value: 4057, note: "32.4%" },
  { label: "Messages sent", value: 3509 },
  { label: "Replies", value: 860, note: "24.5%" },
  { label: "Interested leads", value: 289, note: "39.2% of 738 tagged" },
];

export const bestCampaigns = [
  { value: "63.7%", label: "acceptance on the best campaign", detail: "249 of 391 requests" },
  { value: "55.6%", label: "reply rate on the best campaign", detail: "99 of 178 messages" },
  { value: "48.2%", label: "average acceptance across selected campaigns" },
  { value: "39.4%", label: "average reply rate across selected campaigns" },
];

// Company names only. The people who replied are not named, on purpose.
export const replyCompanies = [
  "Uber",
  "Google",
  "Disney",
  "Wayfair",
  "Accenture",
  "JPMorgan",
  "Bank of America",
  "PNC",
  "Biogen",
  "Nuro",
  "UConn",
  "Samba TV",
  "SEON",
  "Zühlke",
  "Sayari",
  "AutoRABIT",
  "Affinity Global",
  "Typeface",
  "Aira",
  "Wander",
];

export type Experiment = { title: string; body: string; link?: string };

export const experiments: Experiment[] = [
  {
    title: "Homework arbitrage",
    body: "Bought homework from one group of classmates and sold it to another at a markup. My first margin.",
  },
  {
    title: "Lobbied my school into an olympiad",
    body: "My school didn't take part in the Science Olympiad. A friend and I lobbied for a month, recruited 20 classmates, and got it in. I ranked 45th in the state.",
  },
  {
    title: "A vacuum cleaner from scrap",
    body: "As a kid I built a working vacuum cleaner and a human-following robot out of scrap. Also a heating-coil water heater, which taught me thermal safety the hard way.",
  },
  {
    title: "Learned to code on a phone",
    body: "No laptop, no home internet. To download anything I travelled 13 km to the nearest WiFi.",
  },
  {
    title: "One email to Harvard",
    body: "I had no qualifications for Harvard's Venture Tech Summer Program, so I wrote to the director. I got in on a 100% scholarship.",
  },
  {
    title: "228 cold emails to people I wanted to learn from",
    body: "Most had never heard of me. 12 replied, including two professors at George Mason University, one of whom took a call and told me what to do next.",
  },
  {
    title: "A job-hunting agent, built on a Friday night",
    body: "Instead of applying to jobs, I spent one Friday night building an autonomous agent that applies for me.",
  },
  {
    title: "Pre-sold things that didn't exist yet",
    body: "Deal Scout, a tool to find brand deals for creators, and an SEO service. I pitched both to buyers before building, to see who would pay.",
  },
  {
    title: "Pitched Formula 1 circuits",
    body: "I want to build motorsport in India one day, so I asked F1 circuits for sponsored places at their events. Yas Marina's commercial team wrote back.",
  },
];

export type Venture = {
  name: string;
  role: string;
  years: string;
  summary: string;
  facts: string[];
  link?: { href: string; label: string };
  image?: string;
};

export const ventures: Venture[] = [
  {
    name: "Growsta",
    role: "Co-founder",
    years: "2026 – now",
    summary:
      "The AI growth team for owner-run businesses that live on enquiries: clinics, salons, law offices, home services, in India, the UAE and Australia. AI agents get them found on Google and in ChatGPT, answer every enquiry in minutes, and follow up until the sale. We charge on outcomes, not retainers.",
    facts: [
      "2 paying clients in the first two weeks, before the product existed",
      "5 beta businesses on performance-linked terms",
      "~$500 in revenue with no outside funding",
    ],
    link: { href: links.growsta, label: "promptlanex.com" },
  },
  {
    name: "Essora",
    role: "Founder",
    years: "2024 – 2025",
    summary:
      "AI sales intelligence and in-app onboarding for long B2B sales cycles. I shut it down when the category filled up and I couldn't answer why us.",
    facts: [
      "MVP live in 8 days with $0 of outside capital",
      "20 startups onboarded in the first 30 days",
      "2 mid-market pilot requests",
    ],
  },
  {
    name: "Calley AI",
    role: "Co-founder",
    years: "2024 – 2025",
    summary:
      "A voice AI agent that cold-calls leads, qualifies them and books meetings for sales and recruitment teams. Started during the Harvard Venture Tech program. We wound it down when my co-founder left for university in the US.",
    facts: [
      "Working prototype in 8 days",
      "20+ customer discovery calls in the first month",
      "~15 startups onboarded in 30 days, ~$5K in pipeline",
    ],
    link: { href: "https://youtu.be/K0pzPqWGrfU", label: "Watch the demo" },
    image: "/images/projects/calley-ai.png",
  },
];

export type Role = { org: string; title: string; years: string; body: string };

export const roles: Role[] = [
  {
    org: "IncrementumX",
    title: "Founding GTM and growth engineer",
    years: "2025 – 2026",
    body: "Built the outbound, lead qualification and pipeline machine for the company and four client workspaces. I took the job without knowing what GTM engineering was, and learned it by running it.",
  },
  {
    org: "Consumer AI startup",
    title: "Growth lead, consulting",
    years: "2026",
    body: "Turning an app with 500,000+ downloads and ~200,000 monthly active users into paying customers, through ICP work, pricing and conversion funnels.",
  },
  {
    org: "Blast AI",
    title: "AI research intern",
    years: "2024",
    body: "Applied research on convolutional neural networks and computer vision models, before university.",
  },
];

export type Build = { name: string; body: string; href?: string; image?: string };

export const builds: Build[] = [
  {
    name: "Parkinson's tremor wearable",
    body: "A watch-like sensor that reads hand tremors by frequency and amplitude. When the hardware alone wasn't accurate enough, I added a voice model.",
    image: "/images/projects/parkinsons-wearable.png",
  },
  {
    name: "VoiceDoc",
    body: "Detects Parkinson's symptoms from voice: tone, jitter and pitch variation.",
    href: "https://github.com/aditya10avg/voice_doc",
  },
  {
    name: "Pixie Style Transformer",
    body: "Open-source image-to-art generator. 700+ users in its first 24 hours.",
    href: "https://github.com/aditya10avg/pixie-style-transformer",
  },
  {
    name: "Protect",
    body: "An LLM that flags financial scam calls from speech patterns and the jargon scammers use.",
    href: "https://github.com/aditya10avg/Protect",
  },
  {
    name: "Neural nets for quantum chemistry",
    body: "Message-passing graph networks that predict quantum properties of organic molecules, for drug discovery.",
    href: "https://github.com/aditya10avg/MPNN-for-Quantum-Biochemistry",
  },
];

export type Accolade = { name: string; detail: string };

export const accolades: Accolade[] = [
  { name: "Harvard Venture Tech Summer Program", detail: "100% scholarship, after one cold email" },
  { name: "Plaksha University Young Technology Scholars", detail: "100% scholarship, residential hardware and robotics program" },
  { name: "MIT LaunchX", detail: "95% merit scholarship" },
  { name: "The Knowledge Society", detail: "90% scholarship, 95% entrance score. Declined for a schedule clash" },
  { name: "Antler", detail: "Selected into the global founder community" },
  { name: "Pinata Pitch Competition", detail: "International finalist" },
  { name: "CBSE Class X", detail: "95%, top 1 percentile nationally" },
  { name: "State Science and Math Olympiad", detail: "45th in the state" },
  { name: "Kota", detail: "Merit scholarship for medical entrance coaching" },
];

// Add photos here as { src: "/images/...", caption: "..." }. The strip stays hidden while empty.
export const photos: { src: string; caption: string }[] = [];
