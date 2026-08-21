import { MessageCircle } from "lucide-react";
import { useMatches } from "@tanstack/react-router";
import { getProduct } from "@/data/catalog";
import { productWhatsappLink, whatsappLink } from "@/data/site";

/** Floating WhatsApp button. On a product page the message is prefilled with the product name. */
export function FloatingWhatsApp() {
  const matches = useMatches();
  const productMatch = matches.find((m) => m.routeId === "/product/$slug");
  const slug = (productMatch?.params as { slug?: string } | undefined)?.slug;
  const product = slug ? getProduct(slug) : undefined;
  const href = product ? productWhatsappLink(product.name) : whatsappLink();

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3.5 text-sm font-semibold text-whatsapp-foreground shadow-lift transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
