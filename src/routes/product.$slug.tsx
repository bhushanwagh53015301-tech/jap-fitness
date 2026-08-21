import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MessageCircle, Phone, Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getCategory, getProduct, relatedProducts } from "@/data/catalog";
import { productWhatsappLink, site } from "@/data/site";
import { CtaButton, EnquiryCta, ProductCard } from "@/components/site/ui-bits";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Product not found | ${site.name}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} | ${site.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: product.shortDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: product.shortDescription },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const category = getCategory(product.category);
  const related = relatedProducts(product);
  const waLink = productWhatsappLink(product.name);

  return (
    <>
      <section className="border-b border-border bg-secondary/50">
        <div className="container-page py-10 md:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link to="/products" className="hover:text-primary">
              Products
            </Link>
            <span>/</span>
            {category && (
              <>
                <Link
                  to="/category/$slug"
                  params={{ slug: category.slug }}
                  className="hover:text-primary"
                >
                  {category.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div>
              <div className="overflow-hidden rounded-4xl border border-border bg-card">
                <img
                  src={product.images[active]}
                  alt={product.name}
                  width={1000}
                  height={1000}
                  className="aspect-square w-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`View image ${i + 1}`}
                      className={`h-20 w-20 overflow-hidden rounded-2xl border-2 transition-colors ${
                        active === i ? "border-primary" : "border-border"
                      }`}
                    >
                      <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                {category && <p className="eyebrow">{category.name}</p>}
                {product.badge && (
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">
                    {product.badge}
                  </span>
                )}
              </div>
              <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
                {product.name}
              </h1>
              {product.price && (
                <p className="mt-3 font-display text-xl font-semibold text-primary">
                  {product.price}
                </p>
              )}
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <ul className="mt-7 space-y-3">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <CtaButton variant="whatsapp" href={waLink}>
                  <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
                </CtaButton>
                <CtaButton href={site.phoneHref} variant="outline">
                  <Phone className="h-4 w-4" /> Call Now
                </CtaButton>
                <CtaButton to="/contact" variant="ghost">
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </CtaButton>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                Availability, pack sizes and pricing are shared directly by our team on enquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <InfoCard title="Benefits" items={product.benefits} />
          <InfoCard title="Ingredients" items={product.ingredients} />
          <InfoCard title="How to use" items={product.usage} />
          <InfoCard title="Who it is for" items={product.whoItIsFor} />
        </div>

        <div className="mt-6 rounded-3xl border border-border bg-card p-7">
          <h2 className="font-display text-lg font-semibold">Nutrition information</h2>
          <dl className="mt-5 divide-y divide-border">
            {product.nutrition.map((n) => (
              <div key={n.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                <dt className="text-muted-foreground">{n.label}</dt>
                <dd className="font-medium">{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-2xl font-semibold">Product FAQs</h2>
          <Accordion type="single" collapsible className="mt-6">
            {product.faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-base">{f.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl font-semibold">Related products</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>

      <EnquiryCta title={`Want more details about ${product.name}?`} />
    </>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-7">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
