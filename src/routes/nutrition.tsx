import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf } from "lucide-react";
import { products } from "@/data/catalog";
import { site } from "@/data/site";
import { EnquiryCta, PageHero, ProductCard } from "@/components/site/ui-bits";

export const Route = createFileRoute("/nutrition")({
  head: () => ({
    meta: [
      { title: `Nutrition Products | ${site.name}` },
      {
        name: "description",
        content:
          "Browse JAP Fitness & Wellness nutraceutical product enquiries, including MEDAYUSH and SHUDDHAYUSH.",
      },
    ],
  }),
  component: NutritionPage,
});

function NutritionPage() {
  const items = products.filter((p) => ["medayush", "shuddhayush"].includes(p.slug));

  return (
    <>
      <PageHero
        eyebrow="Nutrition"
        title="Nutraceutical product range"
        description="MEDAYUSH and SHUDDHAYUSH product pages now use the Instagram product creatives and ingredient information shown in those posts."
      />

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            "Product images from Instagram are now connected",
            "Ingredients and pack sizes are listed from the product creatives",
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-border bg-card p-7">
              <Leaf className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-display text-lg font-semibold">{item}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Final pricing, stock and usage details should be confirmed by WhatsApp enquiry.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Nutrition products</h2>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
