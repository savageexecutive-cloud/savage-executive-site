export const SITE = {
  name: "Savage Executive",
  tagline: "Wisdom for the weight you carry.",
  description:
    "Field notes from a real week of leading. A weekly podcast and a Monday email for faith-driven leaders in churches, schools, and businesses.",
  email: "steve@savageexecutive.com",
  url: "https://savageexecutive.com",
  calendlyUrl: "https://calendly.com/savageexecutive/30min",
  ga4Id: "G-JRQNY4BFV0",
} as const;

export const NAV_LINKS = [
  { label: "Bootcamp", href: "/bootcamp" },
  { label: "Money Executive", href: "/the-money-executive" },
  { label: "The Briefing", href: "/briefing" },
  { label: "Podcast", href: "/podcast" },
  { label: "Writing", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export const BOOTCAMP = {
  name: "The Executive Pastor Bootcamp",
  price: "$1,500",
  smallChurchPrice: "$300",
  privatePrice: "$5,000",
  deskPrice: "$290",
} as const;

export const STATS = [
  { value: "160+", label: "Employees", sublabel: "led today" },
  { value: "250+", label: "Volunteers", sublabel: "serving each week" },
  {
    value: "$30M+",
    label: "In property led today,",
    sublabel: "$15M+ of it purchased and renovated under my leadership",
  },
  { value: "12 years", label: "Consecutive,", sublabel: "under budget" },
] as const;

export const SERVICE_AREAS = [
  {
    title: "Financial Clarity & Strategy",
    description:
      "Monthly financial health reviews, P&L analysis, cash flow management, and building the reserves that fund vision — not just operations.",
    icon: "chart",
  },
  {
    title: "Operational Excellence",
    description:
      "Systems, processes, and team structures that scale. Building infrastructure your organization can grow on for decades.",
    icon: "cog",
  },
  {
    title: "Strategic Planning & Execution",
    description:
      "Aligning vision, resources, and execution into a plan your team can actually follow — with accountability built in.",
    icon: "target",
  },
  {
    title: "Team & Organizational Design",
    description:
      "Right people, right seats. Building teams that multiply your capacity instead of draining it.",
    icon: "people",
  },
  {
    title: "Capital Projects & Real Estate",
    description:
      "Navigating property acquisitions, building campaigns, and major capital decisions with wisdom and financial discipline.",
    icon: "building",
  },
  {
    title: "Board & Stakeholder Strategy",
    description:
      "Helping boards shift from reactive oversight to strategic partnership. Preparing leaders for high-stakes conversations.",
    icon: "handshake",
  },
] as const;

export const SPEAKING_TOPICS = [
  {
    number: "01",
    title: "Leadership Clarity & Organizational Health",
    description:
      "How to lead with clarity when everything feels urgent. Building organizations that don’t depend entirely on you.",
    points: [
      "Identify what’s actually urgent vs. what feels urgent",
      "Build systems that scale without burning out",
      "Create organizational clarity that frees your team",
    ],
  },
  {
    number: "02",
    title: "Financial Stewardship & Margin for Mission",
    description:
      "How to manage finances as a steward, not an owner. Creating financial margin so you can say yes to the right things.",
    points: [
      "Shift from financial survival to financial strategy",
      "Build reserves that fund vision, not just operations",
      "Make decisions from abundance, not scarcity",
    ],
  },
  {
    number: "03",
    title: "Vision-Driven Leadership & Sustainable Impact",
    description:
      "How to cast vision that moves people, then build the operational foundation to sustain it for decades.",
    points: [
      "Articulate vision people want to follow",
      "Build infrastructure that outlasts your energy",
      "Lead for the long game, not just this quarter",
    ],
  },
] as const;

export const VENUE_TYPES = [
  {
    title: "Staff Retreats",
    description: "For leadership teams needing alignment and fresh perspective",
  },
  {
    title: "Leadership Conferences",
    description: "For audiences of leaders who want practical wisdom, not theory",
  },
  {
    title: "Executive Pastor Gatherings",
    description:
      "For ministry operators who run the engine behind the vision",
  },
  {
    title: "Donor & Board Environments",
    description:
      "For key stakeholders who need to understand stewardship at scale",
  },
] as const;
