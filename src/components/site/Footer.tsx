import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/catalog";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-8 bg-forest-deep text-primary-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/12 font-display text-sm font-bold">
              JAP
            </span>
            <span className="font-display text-base font-semibold">Fitness & Wellness</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            A showcase of our fitness, nutrition and wellness range. Send an enquiry and our team
            will guide you.
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/85 hover:text-primary-foreground"
          >
            <Instagram className="h-4 w-4" /> {site.instagramHandle}
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
            Categories
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="text-primary-foreground/75 hover:text-primary-foreground"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { label: "Products", to: "/products" },
              { label: "Fitness", to: "/fitness" },
              { label: "Nutrition", to: "/nutrition" },
              { label: "Wellness", to: "/wellness" },
              { label: "About", to: "/about" },
              { label: "Blog", to: "/blog" },
              { label: "Contact", to: "/contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-primary-foreground/75 hover:text-primary-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {site.address}
            </li>
            <li className="pt-1 text-primary-foreground/60">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/12">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>This website is a product showcase - enquiries only, no online ordering.</p>
        </div>
      </div>
    </footer>
  );
}
