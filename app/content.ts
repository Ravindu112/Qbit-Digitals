import {
  PanelsTopLeft,
  PenTool,
  AudioLines,
  Megaphone,
  Search,
  ScanLine,
  Boxes,
} from "lucide-react";

export const services = [
  {
    icon: PanelsTopLeft,
    name: "Web design & development",
    short: "Web design",
    description:
      "From the first wireframe to a live site, we design around the action you want visitors to take. Every page gets a mobile layout, accessible interactions and a performance check.",
    deliverables: ["UI & UX design", "Next.js development", "E-commerce"],
  },
  {
    icon: PenTool,
    name: "Branding & graphic design",
    short: "Branding",
    description:
      "We give your brand a look people recognise across a shopfront, a phone screen and everything in between. You get the files and guidance to keep it consistent.",
    deliverables: [
      "Visual identity",
      "Brand guidelines",
      "Marketing materials",
    ],
  },
  {
    icon: AudioLines,
    name: "Social media marketing",
    short: "Social media",
    description:
      "We plan what to post, where to post it and why. Each content calendar pairs audience insights with creative ideas you can review before they go live.",
    deliverables: [
      "Channel strategy",
      "Content calendars",
      "Performance reports",
    ],
  },
  {
    icon: Megaphone,
    name: "Digital advertising",
    short: "Digital advertising",
    description:
      "We connect the right audience to a relevant offer, from the first ad to the landing page. We test variations and track the actions that matter to your business.",
    deliverables: ["Meta ads", "Google Ads", "Conversion tracking"],
  },
  {
    icon: ScanLine,
    name: "Content creation",
    short: "Content creation",
    description:
      "We turn the stories behind your products into short videos, campaign visuals and copy that feel at home on each channel.",
    deliverables: ["Art direction", "Short-form video", "Copywriting"],
  },
  {
    icon: Search,
    name: "Search & AI visibility",
    short: "SEO & AI search",
    description:
      "We structure your site and write useful answers to the questions your customers ask. That helps search engines and AI tools understand your business.",
    deliverables: [
      "Technical SEO",
      "Answer engine optimisation",
      "Generative engine optimisation",
    ],
  },
  {
    icon: Boxes,
    name: "AI & automation",
    short: "AI & automation",
    description:
      "We map repetitive work and connect tools you already use. Start with one task, like sorting enquiries or drafting a follow-up for your team to review.",
    deliverables: ["Workflow design", "Tool integrations", "AI assistants"],
  },
];

export const projects = [
  {
    name: "Mirissa House",
    type: "Website & digital experience",
    image: "/images/mirissa.webp",
    alt: "Website concept for a tropical boutique hotel on the southern coast of Sri Lanka",
    headline: "A first glimpse of the coast.",
    brief:
      "How can an independent hotel make the stay feel tangible before a guest even checks availability?",
    idea: "The coastline fills the first screen. A quiet serif wordmark gives the house a sense of place, while a short menu puts rooms, experiences and booking within reach. On mobile, the booking action stays close to the guest’s thumb.",
    tags: ["Art direction", "UI & UX design", "Booking flow"],
    service: 0,
  },
  {
    name: "Zesta",
    type: "Brand identity & campaign",
    image: "/images/zesta.webp",
    alt: "Orange and lemon citrus soda cans with a bold green wordmark suspended over an orange background",
    headline: "A splash of citrus in the feed.",
    brief:
      "How can a new soda stand out in a fast scroll and still feel familiar on a crowded shelf?",
    idea: "A vertical wordmark uses the full height of the can. Saturated citrus colours separate the flavours, and a single illustrated motif carries across packaging and social layouts. A tilted pair of cans gives the launch image its sense of movement.",
    tags: ["Brand identity", "Packaging", "Campaign creative"],
    service: 1,
  },
];

export const faqs = [
  [
    "Can I start with just one service?",
    "Yes. A landing page, a visual identity or a single ad campaign can be a complete project. If the work grows, we can build on the same design and strategy.",
  ],
  [
    "What does a project cost?",
    "Pricing depends on the scope, timeline and deliverables. Share your goals and any budget range you have in mind. We’ll outline the work and agree on a quote before it begins.",
  ],
  [
    "How long will my project take?",
    "A campaign concept and a full website follow different schedules. Once we know your deadline, the content you already have and who needs to approve the work, we’ll plan milestones with you.",
  ],
  [
    "Can you work with my existing brand?",
    "Yes. Share your logo, brand guide, website or recent campaign. We can design within your current visual identity or propose a focused refresh.",
  ],
  [
    "What happens after launch?",
    "We’ll agree on the handover from the start. That can include editable assets, a website walkthrough or an ongoing plan for updates, campaign reporting and optimisation.",
  ],
];

export const contact = {
  email: process.env.NEXT_PUBLIC_QBIT_EMAIL?.trim() || "qbitdigitalsinfo@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_QBIT_WHATSAPP?.replace(/\D/g, "") || "",
};
