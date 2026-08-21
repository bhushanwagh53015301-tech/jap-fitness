export const site = {
  name: "JAP Fitness & Wellness",
  shortName: "JAP",
  tagline: "Fitness. Nutrition. Wellness.",
  description:
    "JAP Fitness & Wellness showcases fitness, nutrition and wellness products. Explore the range and send an enquiry on WhatsApp.",
  whatsappNumber: "919021185118",
  phoneDisplay: "+91 90211 85118",
  phoneHref: "tel:+919021185118",
  email: "hello@japfitnesswellness.com",
  instagramHandle: "@japfitnessandwellness",
  instagramUrl: "https://www.instagram.com/japfitnessandwellness/",
  address: "A/p Burli, Tal - Palus, Dist - Sangli, 416308",
  hours: "Mon - Sat, 9:00 AM - 8:00 PM",
};

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ?? `Hello ${site.name}, I would like to know more about your products.`,
  );
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function productWhatsappLink(productName: string) {
  return whatsappLink(`Hello ${site.name}, I would like to know more about ${productName}.`);
}

export const nav = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Fitness", to: "/fitness" },
  { label: "Nutrition", to: "/nutrition" },
  { label: "Wellness", to: "/wellness" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;
