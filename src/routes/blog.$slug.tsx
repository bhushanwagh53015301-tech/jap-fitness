import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getPost, posts } from "@/data/blog";
import { site } from "@/data/site";
import { EnquiryCta } from "@/components/site/ui-bits";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Article not found | ${site.name}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} | ${site.name}`;
    return {
      meta: [
        { title },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BlogDetail,
});

function BlogDetail() {
  const { post } = Route.useLoaderData();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article className="container-page py-12 md:py-16">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>
        <div className="mx-auto mt-8 max-w-3xl">
          <p className="eyebrow">
            {post.category} · {post.readTime}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            width={1200}
            height={900}
            className="mt-8 w-full rounded-4xl border border-border object-cover"
          />
          <div className="mt-10 space-y-5">
            {post.body.map((para, i) => (
              <p key={i} className="text-lg leading-relaxed text-foreground/85">
                {para}
              </p>
            ))}
          </div>
        </div>

        {more.length > 0 && (
          <div className="mx-auto mt-16 max-w-3xl border-t border-border pt-10">
            <h2 className="font-display text-xl font-semibold">Keep reading</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {more.map((p) => (
                <Link
                  key={p.slug}
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40"
                >
                  <p className="eyebrow">{p.category}</p>
                  <h3 className="mt-2 font-display text-base font-semibold">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
      <EnquiryCta />
    </>
  );
}
