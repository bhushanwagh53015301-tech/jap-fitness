import { createFileRoute, Link } from "@tanstack/react-router";
import { posts } from "@/data/blog";
import { site } from "@/data/site";
import { EnquiryCta, PageHero } from "@/components/site/ui-bits";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: `Blog | Fitness, Nutrition & Wellness Notes | ${site.name}` },
      {
        name: "description",
        content:
          "Notes on training, everyday nutrition and recovery from the JAP Fitness & Wellness team.",
      },
      { property: "og:title", content: `Blog | ${site.name}` },
      {
        property: "og:description",
        content: "Notes on training, everyday nutrition and recovery.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Fitness, nutrition & wellness notes"
        description="Short reads on training, eating and recovery. New articles are added regularly."
      />
      <section className="container-page py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="p-6">
                <p className="eyebrow">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="mt-3 font-display text-xl font-semibold leading-snug">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <EnquiryCta />
    </>
  );
}
