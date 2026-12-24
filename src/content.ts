// Every fact shown on the site lives here. Edit this file to update the site.
// Sources: CV (Dec 2026), "Weird Experiments & Achievements" outcomes doc, the
// Emergent Ventures draft, and the evidence pack (certificates, emails). Where a
// certificate or email disagrees with a doc, the certificate or email wins.
// Proof images live in /public/proof. Third-party names and addresses in them are blurred.

export const links = {
  email: "adityavg1005@gmail.com",
  x: "https://x.com/NotElonYet",
  xHandle: "@NotElonYet",
  linkedin: "https://www.linkedin.com/in/aditya-gayakwad-ba993026a/",
  github: "https://github.com/aditya10avg",
  instagram: "https://www.instagram.com/adiitya_g10/",
  growsta: "https://promptlanex.com/",
};

export type Media = { src: string; alt: string; caption?: string };

export const pastList: string[] = [
  "Sent 12,504 LinkedIn connection requests in eight months and turned them into 289 interested leads, without a single InMail.",
  "Wrote 184 cold emails by hand and got replies from people at Uber, Google, Disney, Accenture and JPMorgan.",
  "Asked Harvard for an application fee waiver in 12th grade. Got in on full financial aid.",
  "Shipped two products in 8 days each and onboarded about 35 startups across them.",
  "Sold Growsta to two paying clients before the product existed.",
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
  { value: "48.2%", label: "average acceptance, selected campaigns" },
  { value: "39.4%", label: "average reply rate, selected campaigns" },
];

export const outboundProof: Media = {
  src: "/proof/outbound-report.webp",
  alt: "Page of the outbound performance report showing 289 interested leads and the combined results table",
  caption: "From the outbound report, 1 Jan to 16 Aug 2026",
};

// Company names only. The people who replied are not named, on purpose.
export const replyCompanies = [
  "Uber", "Google", "Disney", "Wayfair", "Accenture", "JPMorgan", "Bank of America", "PNC", "Biogen", "Nuro",
  "UConn", "Samba TV", "SEON", "Zühlke", "Sayari", "AutoRABIT", "Affinity Global", "Typeface", "Aira", "Wander",
];

export type Experiment = { title: string; body: string; media?: Media[]; tag?: string };

export const experiments: Experiment[] = [
  {
    tag: "Age 12",
    title: "Lobbied my school into an olympiad",
    body: "My school didn't take part in olympiads. A friend and I lobbied for a month, recruited 20 classmates, and got it in. I came first in my class and 43rd in the state.",
    media: [
      {
        src: "/proof/olympiad.webp",
        alt: "International Talent Hunt Olympiad 2018 certificate: Class 7, 1st in class, state rank 43",
        caption: "International Talent Hunt Olympiad 2018",
      },
    ],
  },
  {
    tag: "12th grade",
    title: "One email to Harvard",
    body: "I couldn't pay the application fee for the Harvard Ventures-TECH Summer Program, so I wrote and asked for a waiver. The organiser who replied covered my fee himself. Then I got in on full financial aid.",
    media: [
      { src: "/proof/hvtsp-reply.webp", alt: "Reply from the Harvard program organiser offering to cover the application fee personally. Sender's name blurred", caption: "The reply, 1 May 2024. Name blurred." },
      { src: "/proof/hvtsp-letter.webp", alt: "HVTSP selection letter: selected on full financial aid", caption: "Selected on full financial aid" },
    ],
  },
  {
    tag: "Dec 2026",
    title: "A cold email to every Formula 1 team",
    body: "I want to build motorsport in India one day. So I wrote to F1 teams and circuits, as a fan from a village, asking for one seat at a 2027 Grand Prix. Yas Marina's commercial team wrote back.",
    media: [
      { src: "/proof/f1-inbox.webp", alt: "Sent folder of emails to Formula 1 teams and circuits, recipients blurred", caption: "41 emails in two days. Names blurred." },
    ],
  },
  {
    tag: "Dec 2026",
    title: "228 people I wanted to learn from",
    body: "I have no network, so I built a list of founders, scientists and leaders and wrote to them. Most had never heard of me. Twelve replied, and one took a call and told me what to do next.",
    media: [
      { src: "/proof/mentor-inbox.webp", alt: "Gmail label mentor-outreach with 86 threads, names and previews blurred", caption: "The mentor-outreach label. Names blurred." },
    ],
  },
  {
    tag: "2026",
    title: "Pre-sold Growsta before it existed",
    body: "We pitched an AI growth team to small businesses before we had built one, to see who would pay. Two signed and paid in the first two weeks.",
    media: [{ src: "/proof/growsta.webp", alt: "Growsta homepage: The AI growth team for small businesses", caption: "What we built after they paid" }],
  },
  {
    tag: "Childhood",
    title: "Learned to code on a phone",
    body: "No laptop, no home internet. To download anything I travelled 13 km to the nearest WiFi.",
    media: [{ src: "/proof/village.webp", alt: "Satellite view of farm fields around my home village", caption: "Home, from above" }],
  },
  {
    title: "Homework arbitrage",
    body: "Bought homework from one group of classmates and sold it to another at a markup. My first margin.",
  },
  {
    title: "A vacuum cleaner from scrap",
    body: "As a kid I built a working vacuum cleaner and a human-following robot out of scrap. Also a heating-coil water heater, which taught me thermal safety the hard way.",
  },
  {
    title: "A job-hunting agent, built on a Friday night",
    body: "Instead of applying to jobs, I spent one Friday night building an autonomous agent that applies for me.",
  },
];

export type Venture = {
  name: string;
  role: string;
  years: string;
  summary: string;
  facts: string[];
  link?: { href: string; label: string };
  media?: Media;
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
      "~$200 in revenue with no outside funding",
    ],
    link: { href: links.growsta, label: "promptlanex.com" },
    media: { src: "/proof/growsta.webp", alt: "Growsta homepage" },
  },
  {
    name: "Essora",
    role: "Founder",
    years: "2024 – 2025",
    summary:
      "AI sales intelligence and in-app onboarding for long B2B sales cycles. I shut it down when the category filled up and I couldn't answer why us.",
    facts: ["MVP live in 8 days with $0 of outside capital", "20 startups onboarded in the first 30 days", "2 mid-market pilot requests"],
  },
  {
    name: "Calley AI",
    role: "Co-founder",
    years: "2024 – 2025",
    summary:
      "A voice AI agent that cold-calls leads, qualifies them and books meetings for sales and recruitment teams. Started during the Harvard program. A team of three. We wound it down together when my co-founders chose university and I chose to keep building.",
    facts: [
      "Working prototype in 8 days",
      "20+ customer discovery calls in the first month",
      "~15 startups onboarded in 30 days, ~$5K in pipeline",
      "Piñata Pitch semifinalist, from 120 submissions",
    ],
    link: { href: "https://youtu.be/K0pzPqWGrfU", label: "Watch the demo" },
    media: { src: "/images/projects/calley-ai.webp", alt: "Calley AI product screenshot" },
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
    image: "/images/projects/parkinsons-wearable.webp",
  },
  { name: "VoiceDoc", body: "Detects Parkinson's symptoms from voice: tone, jitter and pitch variation.", href: "https://github.com/aditya10avg/voice_doc" },
  { name: "Pixie Style Transformer", body: "Open-source image-to-art generator. 700+ users in its first 24 hours.", href: "https://github.com/aditya10avg/pixie-style-transformer" },
  { name: "Protect", body: "An LLM that flags financial scam calls from speech patterns and the jargon scammers use.", href: "https://github.com/aditya10avg/Protect" },
  {
    name: "Neural nets for quantum chemistry",
    body: "Message-passing graph networks that predict quantum properties of organic molecules, for drug discovery.",
    href: "https://github.com/aditya10avg/MPNN-for-Quantum-Biochemistry",
  },
];

export type Accolade = { name: string; detail: string; year?: string; media?: Media[] };

export const accolades: Accolade[] = [
  {
    name: "Harvard Ventures-TECH Summer Program",
    year: "2024",
    detail: "Full financial aid. Completed, certificate signed by the executive director.",
    media: [
      { src: "/proof/hvtsp-certificate.webp", alt: "HVTSP certificate of completion, August 2024", caption: "Certificate of completion" },
      { src: "/proof/hvtsp-letter.webp", alt: "HVTSP selection letter on full financial aid", caption: "Selection letter" },
    ],
  },
  {
    name: "LaunchX Online Entrepreneurship Program",
    year: "2024",
    detail: "Started at MIT, now independent. They covered $6,250 of the fee. I paid $250.",
    media: [
      { src: "/proof/launchx-admit.webp", alt: "LaunchX 2024 admission email", caption: "Admission" },
      { src: "/proof/launchx-aid.webp", alt: "LaunchX financial support decision: $6,250 towards the fee", caption: "$6,250 in support" },
    ],
  },
  {
    name: "Piñata Pitch",
    year: "2025",
    detail: "Picked from 120 submissions, then represented Calley AI in the semifinals.",
    media: [
      { src: "/proof/pinata-email.webp", alt: "Piñata Pitch email: out of 120 submissions, we're proceeding with yours", caption: "Out of 120" },
      { src: "/proof/pinata-certificate.webp", alt: "Piñata Pitch certificate of distinction for representing Calley AI at the semifinals", caption: "Certificate of distinction" },
    ],
  },
  {
    name: "Plaksha University Young Technology Scholars",
    year: "2024",
    detail: "100% scholarship, two-week residential program. Built a body-worn sensor for Parkinson's with my team.",
    media: [
      { src: "/proof/plaksha-certificate.webp", alt: "Plaksha University certificate of recognition for completing Young Technology Scholars, June 2024", caption: "Certificate of recognition" },
      { src: "/proof/plaksha-letter.webp", alt: "Plaksha University letter of appreciation for the YTS 2024 cohort, project: BWS for PD", caption: "Letter of appreciation" },
    ],
  },
  { name: "The Knowledge Society", detail: "90% scholarship, 95% entrance score. Declined for a schedule clash" },
  { name: "Antler", detail: "Selected into the global founder community" },
  {
    name: "International Talent Hunt Olympiad",
    year: "2018",
    detail: "1st in my class and 43rd in the state, at an olympiad I lobbied my school into.",
    media: [
      {
        src: "/proof/olympiad.webp",
        alt: "International Talent Hunt Olympiad 2018 certificate: Class 7, 1st in class, state rank 43",
        caption: "Certificate, Silverzone 2018",
      },
    ],
  },
  { name: "CBSE Class X", detail: "95%, top 1 percentile nationally" },
  { name: "Kota", detail: "Merit scholarship for medical entrance coaching" },
];
