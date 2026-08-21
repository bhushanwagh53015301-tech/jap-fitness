import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, goals, products } from "@/data/catalog";
import { site } from "@/data/site";
import { EnquiryCta, PageHero, ProductCard } from "@/components/site/ui-bits";

type Search = { goal?: string | undefined; category?: string | undefined };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    goal: typeof search["goal"] === "string" ? search["goal"] : undefined,
    category: typeof search["category"] === "string" ? search["category"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: `All Products | ${site.name}` },
      {
        name: "description",
        content:
          "Browse the complete JAP Fitness & Wellness product range by category or goal, and enquire on WhatsApp.",
      },
      { property: "og:title", content: `All Products | ${site.name}` },
      {
        property: "og:description",
        content:
          "Browse the complete JAP Fitness & Wellness product range and enquire on WhatsApp.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { goal, category } = Route.useSearch();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesRoute =
        (!goal || p.goals.includes(goal)) && (!category || p.category === category);
      const matchesSearch =
        !normalized ||
        [p.name, p.shortDescription, p.description, p.badge, ...p.ingredients]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return matchesRoute && matchesSearch;
    });
  }, [category, goal, query]);

  return (
    <>
      <PageHero
        eyebrow="Our range"
        title="Shop by product or concern"
        description="Browse MEDAYUSH, SHUDDHAYUSH and the 90-day program by goal, category or ingredient, then enquire directly on WhatsApp."
      />

      <section className="container-page py-12 md:py-16">
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft md:p-6">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search MEDAYUSH, SHUDDHAYUSH, garcinia, triphala..."
              className="h-12 w-full rounded-full border border-input bg-background pl-11 pr-4 text-sm outline-none transition-colors focus:border-primary"
            />
          </label>
        </div>

        <div className="mt-8 space-y-6">
          <FilterRow
            label="Shop category"
            items={categories.map((c) => ({ slug: c.slug, name: c.name }))}
            active={category}
            build={(slug) => ({ goal, category: slug })}
          />
          <FilterRow
            label="Select concern"
            items={goals.map((g) => ({ slug: g.slug, name: g.name }))}
            active={goal}
            build={(slug) => ({ goal: slug, category })}
          />
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          Showing {filtered.length} of {products.length} products
        </p>

        {filtered.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-3xl border border-border bg-card p-10 text-center text-muted-foreground">
            No products match this filter yet.
          </p>
        )}
      </section>

      <EnquiryCta />
    </>
  );
}

function FilterRow({
  label,
  items,
  active,
  build,
}: {
  label: string;
  items: { slug: string; name: string }[];
  active?: string;
  build: (slug?: string) => Search;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <Link
        to="/products"
        search={build(undefined)}
        className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
          active
            ? "border-border bg-card text-foreground/70"
            : "border-primary bg-primary text-primary-foreground"
        }`}
      >
        All
      </Link>
      {items.map((i) => (
        <Link
          key={i.slug}
          to="/products"
          search={build(i.slug)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            active === i.slug
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground/70 hover:border-primary/40"
          }`}
        >
          {i.name}
        </Link>
      ))}
    </div>
  );
}
