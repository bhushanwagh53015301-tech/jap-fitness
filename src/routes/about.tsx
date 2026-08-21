import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, MessageCircle, ShieldCheck } from "lucide-react";
import { instagramImages } from "@/data/catalog";
import { site, whatsappLink } from "@/data/site";
import { CtaButton, EnquiryCta, PageHero } from "@/components/site/ui-bits";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About | ${site.name}` },
      {
        name: "description",
        content:
          "Learn about JAP Fitness & Wellness, its product range and direct enquiry support.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About JAP"
        title="Fitness and wellness support from Sangli"
        description={`${site.name} shares product information, wellness formula updates and program enquiries through Instagram and WhatsApp.`}
      >
        <div className="flex flex-wrap gap-3">
          <CtaButton variant="whatsapp" href={whatsappLink()}>
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </CtaButton>
          <CtaButton href={site.instagramUrl} variant="outline">
            <Instagram className="h-4 w-4" /> Instagram
          </CtaButton>
        </div>
      </PageHero>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <ShieldCheck className="h-7 w-7 text-primary" />
            <h2 className="mt-5 text-3xl font-semibold">We care about clear enquiries</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              This website now uses JAP product creatives from the Instagram account and gives each
              product a dedicated enquiry page. Visitors can browse the range, compare categories
              and contact the team directly for current details.
            </p>
            <div className="mt-8">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                View products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {instagramImages.slice(0, 4).map((img) => (
              <img
                key={img}
                src={img}
                alt={`${site.name} product creative`}
                loading="lazy"
                width={1000}
                height={1000}
                className="aspect-square rounded-3xl border border-border object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
