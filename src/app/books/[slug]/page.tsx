import { ArrowLeft, BookOpenCheck, Clock3, PackageCheck, ShoppingBag, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/shop/book-card";
import { Badge } from "@/components/ui/badge";
import { BookCover } from "@/components/ui/book-cover";
import { LinkButton } from "@/components/ui/button";
import { books, formatCurrency, getBookBySlug } from "@/lib/books";

type BookDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return books.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }: BookDetailsPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  return {
    title: book ? `${book.title} | Thaqib` : "Book | Thaqib",
    description: book?.description,
  };
}

export default async function BookDetailsPage({ params }: BookDetailsPageProps) {
  const { slug } = await params;
  const book = getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const relatedBooks = books.filter((item) => item.category === book.category && item.id !== book.id).slice(0, 3);
  const fallbackRelated = relatedBooks.length > 0 ? relatedBooks : books.filter((item) => item.id !== book.id).slice(0, 3);

  return (
    <>
      <section className="border-b border-primary/10 bg-cream/50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <LinkButton href="/shop" variant="ghost" className="px-0 hover:bg-transparent">
            <ArrowLeft size={18} />
            Back to shop
          </LinkButton>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="flex justify-center rounded-md border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-accent/12 to-sage/10 p-10 shadow-card">
            <BookCover title={book.title} author={book.author} cover={book.cover} size="lg" />
          </div>

          <div>
            <Badge>{book.category}</Badge>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-primary sm:text-6xl">{book.title}</h1>
            <p className="mt-3 text-lg text-muted-ink">by {book.author}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-cream">
                <Star size={16} fill="currentColor" />
                {book.rating}
              </span>
              {book.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-primary/12 bg-cream px-3 py-1 text-sm font-semibold text-primary">
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-ink">{book.description}</p>
            <blockquote className="mt-6 border-l-2 border-accent pl-5 font-serif text-2xl leading-snug text-primary">
              "{book.quote}"
            </blockquote>

            <div className="mt-8 flex flex-col gap-4 rounded-md border border-primary/10 bg-cream/75 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-ink">Price</p>
                <div className="mt-1 flex items-end gap-3">
                  <span className="font-serif text-4xl text-primary">{formatCurrency(book.price)}</span>
                  {book.compareAt ? (
                    <span className="pb-1 text-sm font-semibold text-muted-ink line-through">{formatCurrency(book.compareAt)}</span>
                  ) : null}
                </div>
              </div>
              <LinkButton href="/cart" variant="gold">
                <ShoppingBag size={18} />
                Add to cart
              </LinkButton>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                [BookOpenCheck, book.format, `${book.pages} pages`],
                [Clock3, book.published, book.language],
                [PackageCheck, `${book.inventory} in stock`, "Ships in 24h"],
              ].map(([Icon, title, text]) => {
                const DetailIcon = Icon as typeof BookOpenCheck;
                return (
                  <div key={String(title)} className="rounded-md border border-primary/10 bg-background/70 p-4">
                    <DetailIcon size={21} className="text-accent" />
                    <p className="mt-3 font-semibold text-primary">{String(title)}</p>
                    <p className="mt-1 text-sm text-muted-ink">{String(text)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-primary/10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Related</p>
              <h2 className="mt-2 font-serif text-4xl text-primary">More from the shelf</h2>
            </div>
            <LinkButton href="/shop" variant="secondary" className="hidden sm:inline-flex">
              View shop
            </LinkButton>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {fallbackRelated.map((item) => (
              <BookCard key={item.id} book={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
