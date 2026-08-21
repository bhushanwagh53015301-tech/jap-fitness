import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, MessageCircle } from "lucide-react";
import { products } from "@/data/catalog";
import { site, whatsappLink } from "@/data/site";
import { CtaButton, EnquiryCta, PageHero, ProductCard } from "@/components/site/ui-bits";

export const Route = createFileRoute("/fitness")({
  head: () => ({
    meta: [
      { title: `Fitness Programs | ${site.name}` },
      {
        name: "description",
        content:
          "Explore JAP Fitness & Wellness fitness support, including the 90-day transformation program and product enquiries.",
      },
    ],
  }),
  component: FitnessPage,
});

function FitnessPage() {
  const items = products.filter((p) => p.goals.includes("program"));

  return (
    <>
      <PageHero
        eyebrow="Fitness"
        title="90-day fitness support"
        description="Program-led support for people who want guidance, product information and direct WhatsApp help from the JAP team."
      >
        <CtaButton
          variant="whatsapp"
          href={whatsappLink(
            "Hello JAP Fitness & Wellness, I want details about the 90-day program.",
          )}
        >
          <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
        </CtaButton>
      </PageHero>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "Program bundle information",
            "Diet and workout guidance enquiries",
            "WhatsApp support details",
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-border bg-card p-7">
              <Dumbbell className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-display text-lg font-semibold">{item}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Confirm current details, eligibility and availability directly with the JAP team.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold">Fitness products and programs</h2>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            All products <ArrowRight className="h-4 w-4" />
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
