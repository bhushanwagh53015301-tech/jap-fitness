import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartPulse } from "lucide-react";
import { products } from "@/data/catalog";
import { site } from "@/data/site";
import { EnquiryCta, PageHero, ProductCard } from "@/components/site/ui-bits";

export const Route = createFileRoute("/wellness")({
  head: () => ({
    meta: [
      { title: `Wellness Products | ${site.name}` },
      {
        name: "description",
        content: "Explore JAP Fitness & Wellness daily wellness and detox formula enquiries.",
      },
    ],
  }),
  component: WellnessPage,
});

function WellnessPage() {
  const items = products.filter((p) => p.goals.includes("daily-wellness"));

  return (
    <>
      <PageHero
        eyebrow="Wellness"
        title="Wellness formulas and support"
        description="A dedicated page for SHUDDHAYUSH, daily wellness enquiries and the wellness side of the 90-day program."
      />

      <section className="container-page py-12 md:py-16">
        <div className="rounded-3xl border border-border bg-card p-7 md:p-10">
          <HeartPulse className="h-6 w-6 text-primary" />
          <h2 className="mt-5 font-display text-2xl font-semibold">Ask before you start</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Wellness products can depend on personal goals and routines. Use the enquiry buttons to
            confirm current stock, usage instructions and suitability with the JAP team.
          </p>
        </div>

        <div className="mt-14 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Wellness products</h2>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            Browse range <ArrowRight className="h-4 w-4" />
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
