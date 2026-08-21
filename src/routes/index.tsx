import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Dumbbell,
  Leaf,
  HeartPulse,
  Instagram,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import fitnessImg from "@/assets/fitness.jpg";
import nutritionImg from "@/assets/nutrition.jpg";
import wellnessImg from "@/assets/wellness.jpg";
import {
  categories,
  featuredProducts,
  goals,
  instagramImages,
  popularProducts,
  testimonials,
} from "@/data/catalog";
import { posts } from "@/data/blog";
import { site, whatsappLink } from "@/data/site";
import { CtaButton, EnquiryCta, ProductCard, SectionHeading } from "@/components/site/ui-bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} | Fitness, Nutrition & Wellness Products` },
      {
        name: "description",
        content:
          "Explore the JAP Fitness & Wellness range across fitness, nutrition and wellness. Find products by goal and send a WhatsApp enquiry.",
      },
      { property: "og:title", content: `${site.name} | Fitness, Nutrition & Wellness Products` },
      {
        property: "og:description",
        content:
          "Explore the JAP Fitness & Wellness range across fitness, nutrition and wellness. Enquire on WhatsApp.",
      },
    ],
  }),
  component: Home,
});

const pillars = [
  {
    icon: Dumbbell,
    title: "Fitness first",
    text: "Products chosen around real training routines, not trends.",
  },
  {
    icon: Leaf,
    title: "Simple and clear",
    text: "Straightforward information with no confusing claims.",
  },
  {
    icon: Users,
    title: "Personal guidance",
    text: "Talk to a real person on WhatsApp before you decide.",
  },
  {
    icon: ShieldCheck,
    title: "Curated range",
    text: "A focused selection instead of an endless catalogue.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-deep">
        <img
          src={heroImage}
          alt="Two people training in a bright studio"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative container-page py-24 md:py-36">
          <div className="max-w-2xl fade-up">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/70">
              {site.tagline}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.03] text-primary-foreground md:text-6xl">
              Train with intent. Recover with care.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              Explore MEDAYUSH, SHUDDHAYUSH and the 90-day transformation program from {site.name}.
              Browse the range and message us for full details.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaButton to="/products" className="px-6 py-3.5">
                Explore Products <ArrowRight className="h-4 w-4" />
              </CtaButton>
              <CtaButton variant="whatsapp" href={whatsappLink()} className="px-6 py-3.5">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Shop the range"
            title="Product categories"
            description="Explore the JAP range by category. Full product details are shared on enquiry."
            action={
              <CtaButton to="/products" variant="ghost">
                View all products <ArrowRight className="h-4 w-4" />
              </CtaButton>
            }
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card hover-lift"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.shortDescription}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Know More <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="bg-secondary/60 section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Start here"
            title="Select concern"
            description="Choose the outcome you want to ask about and go straight to the matching JAP products."
            align="center"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map((g) => (
              <Link
                key={g.slug}
                to="/products"
                search={{ goal: g.slug }}
                className="flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <span>
                  <span className="block font-display text-base font-semibold">{g.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{g.description}</span>
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  View products <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Featured"
            title="Best enquiry products"
            description="Product-first cards with real Instagram creatives, pack details and direct WhatsApp enquiry."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Why JAP */}
      <section className="bg-forest-deep py-20 text-primary-foreground md:py-28">
        <div className="container-page">
          <p className="eyebrow text-primary-foreground/60">Why JAP</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">Why {site.name}</h2>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.title}>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-foreground/10">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fitness / Nutrition / Wellness */}
      <PillarSection
        eyebrow="Fitness"
        title="Training support for every kind of week"
        text="From strength routines to everyday movement, the fitness side of the range is built around consistency."
        image={fitnessImg}
        to="/fitness"
        icon={Dumbbell}
      />
      <PillarSection
        eyebrow="Nutrition"
        title="Nutrition that fits your routine"
        text="Simple, everyday nutrition products meant to sit alongside a balanced diet — not replace it."
        image={nutritionImg}
        to="/nutrition"
        reverse
        icon={Leaf}
      />
      <PillarSection
        eyebrow="Wellness"
        title="Recovery, balance and rest"
        text="The quieter half of progress. Wellness essentials for winding down and looking after yourself."
        image={wellnessImg}
        to="/wellness"
        icon={HeartPulse}
      />

      {/* Popular */}
      <section className="bg-secondary/60 section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Most enquired" title="Popular products" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Built around fitness, nutrition and wellness
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {site.name} brings together focused wellness formulas and guided fitness support for
              people who want a clearer routine.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We keep things simple: show you what we offer, answer your questions directly, and let
              you decide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton to="/about">Know More</CtaButton>
              <CtaButton to="/contact" variant="outline">
                Enquire Now
              </CtaButton>
            </div>
          </div>
          <div className="overflow-hidden rounded-4xl border border-border">
            <img
              src={heroImage}
              alt={`${site.name} training studio`}
              loading="lazy"
              width={1920}
              height={1280}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="bg-secondary/60 section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Instagram"
            title={`Follow ${site.instagramHandle}`}
            description="Product updates, training notes and behind-the-scenes posts."
            action={
              <CtaButton href={site.instagramUrl} variant="outline">
                <Instagram className="h-4 w-4" /> Visit Instagram
              </CtaButton>
            }
          />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {instagramImages.map((img, i) => (
              <a
                key={i}
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-border"
              >
                <img
                  src={img}
                  alt={`${site.name} Instagram post`}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-forest-deep/0 text-primary-foreground opacity-0 transition-all duration-300 group-hover:bg-forest-deep/45 group-hover:opacity-100">
                  <Instagram className="h-6 w-6" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Feedback"
            title="What people say"
            description="Verified customer feedback will be published here."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="rounded-3xl border border-border bg-card p-7">
                <Quote className="h-6 w-6 text-accent" />
                <blockquote className="mt-4 text-base leading-relaxed text-foreground/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold">
                  {t.name}
                  <span className="ml-2 font-normal text-muted-foreground">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="bg-secondary/60 section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="Journal"
            title="From the blog"
            action={
              <CtaButton to="/blog" variant="ghost">
                All articles <ArrowRight className="h-4 w-4" />
              </CtaButton>
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group overflow-hidden rounded-3xl border border-border bg-card hover-lift"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="p-6">
                  <p className="eyebrow">
                    {post.category} · {post.readTime}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}

function PillarSection({
  eyebrow,
  title,
  text,
  image,
  to,
  reverse,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  to: string;
  reverse?: boolean;
  icon: typeof Sparkles;
}) {
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div className={reverse ? "lg:order-2" : undefined}>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Icon className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-5">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{title}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{text}</p>
          <div className="mt-8">
            <CtaButton to={to}>
              Know More <ArrowRight className="h-4 w-4" />
            </CtaButton>
          </div>
        </div>
        <div
          className={`overflow-hidden rounded-4xl border border-border ${reverse ? "lg:order-1" : ""}`}
        >
          <img
            src={image}
            alt={eyebrow}
            loading="lazy"
            width={1200}
            height={900}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
