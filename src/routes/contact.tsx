import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { CtaButton, PageHero } from "@/components/site/ui-bits";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact | ${site.name}` },
      {
        name: "description",
        content:
          "Contact JAP Fitness & Wellness on WhatsApp, phone or Instagram for product and program enquiries.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Ask about products, pricing or programs"
        description="Send a WhatsApp message for the quickest product enquiry. The team can confirm availability, pricing, delivery and usage details."
      >
        <div className="flex flex-wrap gap-3">
          <CtaButton variant="whatsapp" href={whatsappLink()}>
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </CtaButton>
          <CtaButton href={site.phoneHref} variant="outline">
            <Phone className="h-4 w-4" /> Call Now
          </CtaButton>
        </div>
      </PageHero>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <ContactCard
            icon={MessageCircle}
            title="WhatsApp"
            text={site.phoneDisplay}
            href={whatsappLink()}
          />
          <ContactCard icon={Phone} title="Phone" text={site.phoneDisplay} href={site.phoneHref} />
          <ContactCard
            icon={Instagram}
            title="Instagram"
            text={site.instagramHandle}
            href={site.instagramUrl}
          />
          <ContactCard icon={Mail} title="Email" text={site.email} href={`mailto:${site.email}`} />
        </div>

        <div className="mt-8 rounded-3xl border border-border bg-card p-7 md:p-10">
          <MapPin className="h-6 w-6 text-primary" />
          <h2 className="mt-4 font-display text-2xl font-semibold">Visit or contact</h2>
          <p className="mt-3 text-muted-foreground">{site.address}</p>
          <p className="mt-2 text-sm text-muted-foreground">{site.hours}</p>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  icon: Icon,
  title,
  text,
  href,
}: {
  icon: typeof MessageCircle;
  title: string;
  text: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="rounded-3xl border border-border bg-card p-7 transition-colors hover:border-primary/40"
    >
      <Icon className="h-5 w-5 text-primary" />
      <h2 className="mt-4 font-display text-lg font-semibold">{title}</h2>
      <p className="mt-2 break-words text-sm text-muted-foreground">{text}</p>
    </a>
  );
}
