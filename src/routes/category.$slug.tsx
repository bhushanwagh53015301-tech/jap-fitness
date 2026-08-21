import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { categories, getCategory, productsByCategory } from "@/data/catalog";
import { site } from "@/data/site";
import { EnquiryCta, PageHero, ProductCard } from "@/components/site/ui-bits";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Category not found | ${site.name}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { category } = loaderData;
    const title = `${category.name} | ${site.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: category.shortDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: category.shortDescription },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const items = productsByCategory(category.slug);

  return (
    <>
      <PageHero eyebrow="Category" title={category.name} description={category.description} />

      <section className="container-page py-12 md:py-16">
        {items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-border bg-card p-10 text-center text-muted-foreground">
            Products for this category will be added soon.
          </p>
        )}

        <div className="mt-16">
          <h2 className="font-display text-xl font-semibold">Other categories</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary/40"
                >
                  {c.name} <ArrowRight className="h-3.5 w-3.5 text-primary" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      <EnquiryCta />
    </>
  );
}
