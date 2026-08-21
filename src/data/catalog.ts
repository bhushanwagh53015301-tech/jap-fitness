import { site } from "./site";

const ig = (file: string) => `/instagram-products/${file}`;

export const instagramImages = [
  ig("3966287392851996052_3966276135183401372.jpg"),
  ig("3966287392851996052_3966276139008475191.jpg"),
  ig("3964773012004319925_3964772420695091346.jpg"),
  ig("3964773012004319925_3964772423849068138.jpg"),
  ig("3963971787238928290.jpg"),
  ig("3957072454755851274.jpg"),
  ig("3951720207423597772.jpg"),
  ig("3948772231584929177.jpg"),
] as const;

export type Category = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  goals: string[];
  shortDescription: string;
  description: string;
  images: string[];
  highlights: string[];
  benefits: string[];
  ingredients: string[];
  nutrition: { label: string; value: string }[];
  usage: string[];
  whoItIsFor: string[];
  faqs: { question: string; answer: string }[];
  price?: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
};

export type Goal = {
  slug: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "weight-management",
    name: "Weight Management",
    shortDescription: "MEDAYUSH and active lifestyle support products.",
    description:
      "Products presented by JAP Fitness & Wellness for weight management enquiries. Speak to the team for suitability, availability, pricing and usage guidance.",
    image: ig("3966287392851996052_3966276135183401372.jpg"),
  },
  {
    slug: "wellness-formulas",
    name: "Wellness Formulas",
    shortDescription: "SHUDDHAYUSH and daily wellness products.",
    description:
      "Wellness formula products shared by JAP Fitness & Wellness. Product details are based on the available Instagram creatives and can be confirmed on enquiry.",
    image: ig("3966287392851996052_3966276139008475191.jpg"),
  },
  {
    slug: "programs",
    name: "Transformation Programs",
    shortDescription: "90-day program and bundle enquiries.",
    description:
      "Program and bundle offers from JAP Fitness & Wellness, including product support and guided routines as promoted on Instagram.",
    image: ig("3957072454755851274.jpg"),
  },
];

export const goals: Goal[] = [
  {
    slug: "weight-management",
    name: "Weight Management",
    description: "For people enquiring about weight-management support.",
  },
  {
    slug: "daily-wellness",
    name: "Daily Wellness",
    description: "For everyday wellness routine enquiries.",
  },
  {
    slug: "detox-wellness",
    name: "Detox & Wellness",
    description: "For wellness formula and detox routine enquiries.",
  },
  {
    slug: "program",
    name: "90-Day Program",
    description: "For guided transformation program enquiries.",
  },
];

const enquiryFaqs = [
  {
    question: "How do I order or enquire?",
    answer:
      "Use the WhatsApp Enquiry button on this page. The JAP team will confirm availability, pricing, delivery and usage guidance.",
  },
  {
    question: "Are the details final?",
    answer:
      "The product names and images are from the official Instagram creatives. Please confirm the latest formula, pack size and offer details directly on WhatsApp.",
  },
];

export const products: Product[] = [
  {
    slug: "medayush",
    name: "MEDAYUSH",
    price: "Ask for price",
    badge: "Weight management",
    category: "weight-management",
    goals: ["weight-management", "program"],
    shortDescription: "Advanced weight management formula shown with a 180-capsule pack.",
    description:
      "MEDAYUSH is presented by JAP Fitness & Wellness as an advanced weight management formula. The Instagram creatives show a 180-capsule nutraceutical blend with ingredients including guggulu, green tea, garcinia, L-carnitine and chromium.",
    images: [
      ig("3966287392851996052_3966276135183401372.jpg"),
      ig("3964773012004319925_3964772420695091346.jpg"),
      ig("3963971787238928290.jpg"),
      ig("3957072454755851274.jpg"),
    ],
    highlights: [
      "180-capsule pack shown in Instagram product creative",
      "Nutraceutical blend branding",
      "Ingredients shown: guggulu, green tea, garcinia, L-carnitine and chromium",
    ],
    benefits: [
      "Designed for weight-management enquiries",
      "Presented for active, healthy lifestyle routines",
      "Full suitability and usage guidance shared by the JAP team",
    ],
    ingredients: ["Guggulu", "Green tea", "Garcinia", "L-carnitine", "Chromium"],
    nutrition: [
      { label: "Pack size shown", value: "180 capsules" },
      { label: "Product type", value: "Nutraceutical" },
    ],
    usage: ["Confirm usage instructions with the JAP Fitness & Wellness team before starting."],
    whoItIsFor: [
      "People enquiring about weight-management support",
      "People interested in the 90-day transformation program bundle",
    ],
    faqs: enquiryFaqs,
    featured: true,
    popular: true,
  },
  {
    slug: "shuddhayush",
    name: "SHUDDHAYUSH",
    price: "Ask for price",
    badge: "Wellness formula",
    category: "wellness-formulas",
    goals: ["daily-wellness", "detox-wellness", "program"],
    shortDescription: "Advanced natural wellness formula shown with a 90-capsule pack.",
    description:
      "SHUDDHAYUSH is presented by JAP Fitness & Wellness as an advanced natural wellness formula. The Instagram creatives show a 90-capsule nutraceutical blend with triphala, curcumin, milk thistle and aloe vera.",
    images: [
      ig("3966287392851996052_3966276139008475191.jpg"),
      ig("3964773012004319925_3964772423849068138.jpg"),
      ig("3963971787238928290.jpg"),
      ig("3957072454755851274.jpg"),
    ],
    highlights: [
      "90-capsule pack shown in Instagram product creative",
      "Advanced natural wellness formula branding",
      "Ingredients shown: triphala, curcumin, milk thistle and aloe vera",
    ],
    benefits: [
      "Designed for wellness formula enquiries",
      "Presented for liver wellness and detoxification routines",
      "Full suitability and usage guidance shared by the JAP team",
    ],
    ingredients: ["Triphala", "Curcumin", "Milk thistle", "Aloe vera"],
    nutrition: [
      { label: "Pack size shown", value: "90 capsules" },
      { label: "Product type", value: "Nutraceutical" },
    ],
    usage: ["Confirm usage instructions with the JAP Fitness & Wellness team before starting."],
    whoItIsFor: [
      "People enquiring about daily wellness support",
      "People interested in the 90-day transformation program bundle",
    ],
    faqs: enquiryFaqs,
    featured: true,
    popular: true,
  },
  {
    slug: "90-days-body-transformation-program",
    name: "90 Days Body Transformation Program",
    price: "Launch offer: ₹1,980",
    badge: "Program bundle",
    category: "programs",
    goals: ["program", "weight-management", "daily-wellness"],
    shortDescription: "Program bundle promoted with MEDAYUSH and SHUDDHAYUSH.",
    description:
      "The 90 Days Body Transformation Program is promoted on JAP Fitness & Wellness Instagram as a guided program bundle featuring MEDAYUSH and SHUDDHAYUSH, with diet plan, workout guide, WhatsApp support and program guidance shown in the creative.",
    images: [
      ig("3957072454755851274.jpg"),
      ig("3963971787238928290.jpg"),
      ig("3966287392851996052_3966276135183401372.jpg"),
      ig("3966287392851996052_3966276139008475191.jpg"),
    ],
    highlights: [
      "Promoted as a 90-day complete transformation program",
      "Creative shows MEDAYUSH and SHUDDHAYUSH included",
      "Creative mentions diet plan, workout guide and WhatsApp support",
    ],
    benefits: [
      "Structured enquiry path for a guided routine",
      "Combines product and program support",
      "Pricing and launch offer details confirmed directly by the team",
    ],
    ingredients: ["MEDAYUSH", "SHUDDHAYUSH"],
    nutrition: [
      { label: "Program duration shown", value: "90 days" },
      { label: "Bundle shown", value: "MEDAYUSH + SHUDDHAYUSH" },
    ],
    usage: [
      "Enquire on WhatsApp to confirm current offer, eligibility and the exact program process.",
    ],
    whoItIsFor: [
      "People looking for guided fitness and wellness support",
      "People who want diet, workout and WhatsApp guidance together",
    ],
    faqs: enquiryFaqs,
    featured: true,
    popular: true,
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter((p) => p.category === slug);
export const productsByGoal = (slug: string) => products.filter((p) => p.goals.includes(slug));
export const featuredProducts = products.filter((p) => p.featured);
export const popularProducts = products.filter((p) => p.popular);
export const relatedProducts = (product: Product) =>
  products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

export const testimonials = [
  {
    name: "JAP Customer",
    role: "Instagram enquiry",
    quote: "Customer feedback and transformation stories can be added here after approval.",
  },
  {
    name: "JAP Customer",
    role: "Program enquiry",
    quote: "Use this section for real, verified results once the team shares final testimonials.",
  },
  {
    name: "JAP Customer",
    role: "Wellness enquiry",
    quote: "This space is ready for genuine feedback from JAP Fitness & Wellness customers.",
  },
];

export const faqs = [
  {
    question: "Can I buy products directly on this website?",
    answer:
      "This website is a product showcase. To order or ask questions, message us on WhatsApp or call us and our team will assist you.",
  },
  {
    question: "How do I know which product suits my goal?",
    answer:
      "Browse products by goal, then send us an enquiry. The JAP team will help you understand what is available for your routine.",
  },
  {
    question: "Where can I see your latest updates?",
    answer: `Follow us on Instagram at ${site.instagramHandle} for the latest posts and product updates.`,
  },
  {
    question: "Do you ship across India?",
    answer: "Availability and delivery details are shared directly on enquiry.",
  },
  {
    question: "How quickly do you respond?",
    answer: "WhatsApp enquiries are usually answered during business hours.",
  },
];
