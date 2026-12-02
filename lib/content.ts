export const shell = "mx-auto w-full max-w-[1180px] px-5 md:px-10";

export const siteUrl = "https://omokehinde.live";

export const profile = {
  name: "Kehinde Fagbenro",
  given: "Kehinde",
  family: "Fagbenro",
  role: "Frontend engineer",
  email: "kennyfagbenro44@gmail.com",
  phone: "+234 906 999 1722",
  phoneHref: "tel:+2349069991722",
  linkedin: "https://www.linkedin.com/in/kehinde-fagbenro-0b3711259/",
  github: "https://github.com/Kenny-svg",
  cv: "/Kehinde-Fagbenro-CV.pdf",
  summary:
    "I make interfaces that behave. React and TypeScript most days, Vue when the brief insists, and a little on-chain work when a wallet belongs in the story.",
  about:
    "I like a screen that feels obvious once it is finished. At Emerging Africa Group I build for Fundall, and I have a habit of turning messy workflows into pieces other people can reuse. Off the usual product work I have shipped wallet flows and a bit of Solidity, mostly because the problem asked for it. I still grin when a layout finally sits still.",
};

export const nav = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#practice", id: "practice", label: "Practice" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

export type Project = {
  index: string;
  title: string;
  summary: string;
  stack: string;
  lane: "Web2" | "Web3";
  live: string;
  github?: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Atlas Capital",
    summary:
      "Sign-in for Atlas Capital ERP, one system for investments, portfolio oversight, finance, compliance, and people.",
    stack: "React",
    lane: "Web2",
    live: "https://atlas-capital-indol.vercel.app/login",
    image: "/work/atlas.png",
    alt: "Atlas Capital ERP sign-in",
  },
  {
    index: "02",
    title: "KenBoard",
    summary:
      "Project and issue tracking with kanban boards, sortable lists, and a change history for every ticket.",
    stack: "React",
    lane: "Web2",
    live: "https://kenboard-eta.vercel.app/login",
    image: "/work/kenboard.png",
    alt: "KenBoard sign-in",
  },
  {
    index: "03",
    title: "Brochthis",
    summary:
      "Give it a company and a homepage. It reads the site and writes a short brochure for customers, investors, and recruits.",
    stack: "React",
    lane: "Web2",
    live: "https://brochthis.vercel.app/",
    image: "/work/brochthis.png",
    alt: "Brochthis brochure maker",
  },
  {
    index: "04",
    title: "Fundall",
    summary:
      "Spend, manage, and grow. The public product for Fundall, the fintech subsidiary of Emerging Africa Group.",
    stack: "React · Fintech",
    lane: "Web2",
    live: "https://fundall.io",
    image: "/work/fundall.png",
    alt: "Fundall homepage",
  },
  {
    index: "05",
    title: "Beyond PKG",
    summary:
      "A packaging house site for retail, food service, and e-commerce, from catalog through contact.",
    stack: "Web",
    lane: "Web2",
    live: "https://beyondpkg.com/",
    image: "/work/beyond.png",
    alt: "Beyond PKG homepage",
  },
  {
    index: "06",
    title: "Qiniruk",
    summary:
      "Admin sign-in for Qiniruk, a find-it product built with Manaknight Digital.",
    stack: "Admin",
    lane: "Web2",
    live: "https://qiniruk.manaknightdigital.com/admin/login",
    image: "/work/qiniruk.png",
    alt: "Qiniruk admin login",
  },
  {
    index: "07",
    title: "Abiola Olunrebi",
    summary:
      "A portfolio for a social and content practice.",
    stack: "Portfolio",
    lane: "Web2",
    live: "https://abiola-smoky.vercel.app/",
    github: "https://github.com/Kenny-svg/Abiola_portfolio",
    image: "/work/abiola.png",
    alt: "Abiola Olunrebi portfolio",
  },
  {
    index: "08",
    title: "FlareRamp Signal",
    summary:
      "A mint ramp from XRPL Testnet to Coston2 FXRP: check, sign, prove, and mint.",
    stack: "TypeScript · Web3",
    lane: "Web3",
    live: "https://flareramp.vercel.app",
    github: "https://github.com/Kenny-svg/flareramp-signal",
    image: "/work/flareramp.png",
    alt: "FlareRamp Signal interface",
  },
  {
    index: "09",
    title: "LocalDAO",
    summary:
      "DAO-oriented contracts for neighborhood investment, using ERC standards and an access-controlled treasury.",
    stack: "Solidity · Hardhat · OpenZeppelin",
    lane: "Web3",
    live: "https://local-dao-seven.vercel.app",
    github: "https://github.com/Kenny-svg/LocalDAO",
    image: "/work/localdao.png",
    alt: "LocalDAO interface",
  },
];

export const marquee = [
  "Buttons with manners",
  "Type that sits still",
  "A layout that exhales",
  "Forms that don't scold",
  "Scroll like cloth",
  "One accent, used well",
  "The quiet loading state",
  "No jumpy modals",
  "Click, then delight",
  "Interfaces with a pulse",
];

export const protocols = [
  {
    title: "EvictionVault",
    href: "https://github.com/Kenny-svg/EvictionVault",
    summary: "Vault-style contracts for deposit, release, and state tracking.",
  },
  {
    title: "TreasuryExecution",
    href: "https://github.com/Kenny-svg/TreasuryExecution",
    summary:
      "Treasury execution with permission checks, execution safety, and gas-aware transaction design.",
  },
];

type Role = {
  role: string;
  org: string;
  place: string;
  dates: string;
  note?: string;
  bullets: string[];
  related?: {
    role: string;
    org: string;
    dates: string;
    detail: string;
    bullets: string[];
  };
};

export const experience: Role[] = [
  {
    role: "Frontend Engineer",
    org: "Emerging Africa Group",
    place: "Lagos, Nigeria",
    dates: "March 2024 — Present",
    note: "Parent company of Fundall. The Fundall contract was group work.",
    bullets: [
      "Led Vue/Nuxt frontend development for multi-module ERP interfaces, including a component-based architecture and an approval-workflow redesign that cut manual processing time by 62%.",
      "Built a reusable UI component library and shared standards for REST integration and responsive layout across financial modules, and kept the UI portable to React/TypeScript.",
      "Set API contracts and UX patterns with product and backend teams, improving release reliability and reducing rework across releases.",
    ],
    related: {
      role: "Frontend Engineer, contract",
      org: "Fundall",
      dates: "February 2024 — Present",
      detail: "Subsidiary, within the group.",
      bullets: [
        "Designed the integration layer between React applications, REST APIs, and third-party verification services for KYC completion and compliance readiness.",
        "Owned the loan management suite, including admin configuration for loan setup, approvals, and repayment tracking.",
        "Shipped fund-transfer, airtime, and staff-management features with role-based access controls for multi-user operations.",
        "Set React standards for component reuse, lazy loading, and state updates, which reduced UI defects and improved runtime performance.",
      ],
    },
  },
  {
    role: "React team lead",
    org: "UltraRentz",
    place: "Remote — United Kingdom",
    dates: "October 2025 — June 2026",
    note: "Internship. Led the React team while integrating the web3 frontend.",
    bullets: [
      "Delivered a production-facing rent-deposit dApp UI so tenants and landlords could manage deposits on-chain, with wallet connection, transaction signing, and live contract state.",
      "Connected the React app to the contracts with Ethers.js and ABIs for balance reads, deposit submission, and rental-agreement tracking.",
      "Built responsive dashboards for on-chain balances, transaction status, and rental agreement state, so people did not have to use raw blockchain tools.",
      "Kept frontend state aligned with deployed contract events, with clearer gas and confirmation feedback so fewer transactions failed.",
    ],
  },
  {
    role: "Remote Frontend Engineer",
    org: "Manaknight Digital",
    place: "Toronto — remote",
    dates: "September 2024 — October 2025",
    bullets: [
      "Built reusable React and TypeScript component libraries for desktop, tablet, and mobile, improving consistency and delivery speed across multiple apps.",
      "Standardized containerized delivery with Docker and contributed to GitHub Actions pipelines so deployments and environments stayed aligned.",
      "Integrated third-party SDKs and APIs into production React interfaces, improving real-time data accuracy.",
    ],
  },
  {
    role: "React developer, contract",
    org: "Webxiel",
    place: "Enugu, Nigeria",
    dates: "February 2023 — September 2023",
    bullets: [
      "Built reusable React components and cut UI defects by 35%.",
      "Turned UI designs into production React interfaces at 95% design-to-implementation accuracy.",
      "Improved content load time by 30% with REST integration and lean data handling in the React client.",
    ],
  },
];

export const practice = [
  {
    title: "On the screen",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React",
      "Next.js",
      "Vue",
      "Nuxt",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Redux",
      "Zustand",
      "Context API",
      "REST APIs",
      "Lazy loading & performance",
    ],
  },
  {
    title: "On the chain",
    items: [
      "Solidity",
      "EVM",
      "Hardhat",
      "Foundry",
      "OpenZeppelin",
      "ERC-20 / 721 / 1155",
      "Ethers.js",
      "Viem",
      "Wagmi",
      "RainbowKit",
      "Web3Modal",
      "The Graph",
      "IPFS",
    ],
  },
  {
    title: "On the bench",
    items: [
      "Git",
      "GitHub Actions",
      "Docker",
      "Vite",
      "Jest",
      "React Testing Library",
      "Figma",
      "Slither",
      "Remix",
    ],
  },
];

export const education = [
  {
    title: "BSc Computer Science",
    place: "National Open University of Nigeria",
    dates: "2023 — 2026",
  },
  {
    title: "Diploma in Computer Science",
    place: "College of Health and Technology, Ekiti State",
    dates: "2020 — 2023",
  },
];

export const certifications = [
  "Web3Bridge Africa — training and internship, 2026",
  "Frontend Engineer Professional Certificate (Meta), Coursera, 2023",
  "Principles of UI/UX (Google), Coursera, 2023",
];
