import { ArrowRight, BookMarked, PackageCheck, ShieldCheck, Sparkles } from "lucide-react";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { Reveal } from "@/components/home/reveal";
import { BookCard } from "@/components/shop/book-card";
import { LinkButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { books, categories, featuredBooks } from "@/lib/books";

const promises = [
  {
    icon: Sparkles,
    title: "Curated shelves",
    text: "Every book is selected for voice, craft, and lasting value.",
  },
  {
    icon: PackageCheck,
    title: "Premium fulfillment",
    text: "Protective packaging, clear order history, and measured service.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted accounts",
    text: "Saved details and order records stay easy to review.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Featured" title="Books with shelf presence">
            Large covers, clear metadata, and confident calls to action create a premium browsing experience.
          </SectionHeading>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredBooks.map((book, index) => (
              <Reveal key={book.id} delay={index * 0.08}>
                <BookCard book={book} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-primary/10 bg-cream/55 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Shop by mood</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
              Browse a bookstore that feels editorial, not endless.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-ink">
              Thaqib organizes books around intent: collect, learn, gift, revisit, or simply read slowly.
            </p>
            <LinkButton href="/shop" variant="primary" className="mt-8">
              Open shop
              <ArrowRight size={18} />
            </LinkButton>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {categories
              .filter((category) => category !== "All")
              .map((category, index) => {
                const count = books.filter((book) => book.category === category).length;
                return (
                  <Reveal key={category} delay={index * 0.05}>
                    <div className="rounded-md border border-primary/10 bg-background/80 p-5 transition hover:-translate-y-1 hover:shadow-card">
                      <BookMarked className="text-accent" size={24} />
                      <h3 className="mt-4 font-serif text-2xl text-primary">{category}</h3>
                      <p className="mt-2 text-sm text-muted-ink">{count} curated title{count > 1 ? "s" : ""}</p>
                    </div>
                  </Reveal>
                );
              })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Service" title="From shelf to doorstep">
            A polished path from discovery to purchase keeps the focus on the books.
          </SectionHeading>
          <div className="grid gap-5 md:grid-cols-3">
            {promises.map((promise, index) => {
              const Icon = promise.icon;
              return (
                <Reveal key={promise.title} delay={index * 0.08}>
                  <div className="h-full rounded-md border border-primary/10 bg-cream/75 p-6 shadow-card">
                    <span className="flex size-12 items-center justify-center rounded-md bg-primary text-accent">
                      <Icon size={23} />
                    </span>
                    <h3 className="mt-5 font-serif text-2xl text-primary">{promise.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted-ink">{promise.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
