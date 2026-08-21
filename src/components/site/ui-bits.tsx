import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { site, whatsappLink, productWhatsappLink } from "@/data/site";
import type { Product } from "@/data/catalog";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-secondary/60">
      <div className="container-page py-14 md:py-20">
        <div className="max-w-3xl fade-up">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] md:text-5xl">{title}</h1>
          {description && (
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function CtaButton({
  to,
  params,
  href,
  variant = "primary",
  children,
  className,
}: {
  to?: string;
  params?: Record<string, string>;
  href?: string;
  variant?: "primary" | "outline" | "whatsapp" | "ghost";
  children: ReactNode;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300";
  const styles = {
    primary: "bg-primary text-primary-foreground hover:bg-forest-deep",
    outline: "border border-primary/25 bg-card text-primary hover:border-primary/60",
    whatsapp: "bg-whatsapp text-whatsapp-foreground hover:brightness-95",
    ghost: "text-primary hover:bg-secondary",
  }[variant];
  const cls = cn(base, styles, className);

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link to={to as any} params={params as any} className={cls}>
      {children}
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card hover-lift">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block overflow-hidden bg-secondary/50"
      >
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-soft">
            {product.badge}
          </span>
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          width={1000}
          height={1000}
          className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold">{product.name}</h3>
          {product.price && (
            <span className="shrink-0 text-right text-sm font-bold text-primary">
              {product.price}
            </span>
          )}
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>
        <div className="mt-5 grid gap-2">
          <CtaButton to="/product/$slug" params={{ slug: product.slug }} className="px-4 py-2.5">
            <ShoppingBag className="h-4 w-4" /> View Product
          </CtaButton>
          <CtaButton
            variant="whatsapp"
            href={productWhatsappLink(product.name)}
            className="px-4 py-2.5"
          >
            <MessageCircle className="h-4 w-4" /> Enquire Now
          </CtaButton>
        </div>
      </div>
    </article>
  );
}

export function EnquiryCta({
  title = "Have a question about a product?",
  description = "Message us on WhatsApp or call and our team will share full details, availability and guidance.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="overflow-hidden rounded-4xl bg-primary px-6 py-14 text-center text-primary-foreground md:px-16 md:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold md:text-4xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/75">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <CtaButton variant="whatsapp" href={whatsappLink()}>
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </CtaButton>
            <CtaButton
              href={site.phoneHref}
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:border-primary-foreground"
            >
              <Phone className="h-4 w-4" /> Call Now
            </CtaButton>
            <CtaButton
              to="/contact"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:border-primary-foreground"
            >
              Enquire Now
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
