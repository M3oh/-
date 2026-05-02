import { BookOpen, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
  { href: "/profile", label: "Profile" },
  { href: "/admin", label: "Admin" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/10 bg-primary text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-accent text-primary">
              <BookOpen size={20} />
            </span>
            <div>
              <p className="font-serif text-2xl">Thaqib</p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">Curated books</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-cream/75">
            Curated editions, thoughtful discovery, and careful service for readers who keep favorite shelves.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Navigation</h3>
          <div className="mt-5 grid gap-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-cream/75 transition hover:text-accent">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Contact</h3>
          <div className="mt-5 grid gap-3 text-sm text-cream/75">
            <span className="flex items-center gap-2">
              <MapPin size={16} />
              Riyadh, Saudi Arabia
            </span>
            <span className="flex items-center gap-2">
              <Mail size={16} />
              hello@thaqib.books
            </span>
            <span className="flex items-center gap-2">
              <Phone size={16} />
              +966 555 018 304
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 px-4 py-5 text-center text-xs text-cream/55">
        Thaqib Bookstore. Curated editions for thoughtful readers.
      </div>
    </footer>
  );
}
