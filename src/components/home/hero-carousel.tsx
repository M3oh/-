"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BookCover } from "@/components/ui/book-cover";
import { Button, LinkButton } from "@/components/ui/button";
import { featuredBooks, formatCurrency } from "@/lib/books";

export function HeroCarousel() {
  const books = useMemo(() => featuredBooks, []);
  const [index, setIndex] = useState(0);
  const active = books[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % books.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [books.length]);

  const goTo = (direction: 1 | -1) => {
    setIndex((current) => (current + direction + books.length) % books.length);
  };

  return (
    <section className="relative isolate min-h-[78svh] overflow-hidden border-b border-primary/10">
      <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(245,233,220,0.98)_0%,rgba(245,233,220,0.88)_43%,rgba(74,44,42,0.16)_100%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-[62%] bg-[radial-gradient(circle_at_58%_42%,rgba(201,166,107,0.42),transparent_31rem)] lg:block" />

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      <div className="absolute right-[-7rem] top-14 hidden h-[34rem] w-[34rem] rounded-full border border-accent/30 lg:block" />
      <div className="absolute right-24 top-28 hidden h-[24rem] w-[24rem] rounded-full border border-primary/10 lg:block" />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${active.id}-mobile-cover`}
          initial={{ opacity: 0, x: 34, rotate: 8 }}
          animate={{ opacity: 0.28, x: 0, rotate: -8 }}
          exit={{ opacity: 0, x: -28, rotate: -14 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="pointer-events-none absolute right-[-2.75rem] top-24 z-0 sm:hidden"
        >
          <BookCover title={active.title} author={active.author} cover={active.cover} size="md" className="w-48" />
        </motion.div>
      </AnimatePresence>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="z-10 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-cream/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Sparkles size={15} />
            Premium curated reads
          </span>
          <h1 className="mt-6 font-serif text-5xl leading-[0.94] text-primary sm:text-7xl lg:text-8xl">
            Thaqib Bookstore
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-ink">
            A refined bookstore experience for discovering collectible editions, thoughtful recommendations, and fast checkout.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/shop" variant="primary">
              Browse books
              <ArrowRight size={18} />
            </LinkButton>
            <LinkButton href={`/books/${active.slug}`} variant="secondary">
              View featured
            </LinkButton>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["1.8k+", "Readers"],
              ["240+", "Curated titles"],
              ["4.9", "Avg rating"],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-primary/15 pl-4">
                <p className="font-serif text-3xl text-primary">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-ink">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative z-0 min-h-[28rem] sm:min-h-[34rem] lg:min-h-[39rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 70, rotate: 8, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, rotate: -4, scale: 1 }}
              exit={{ opacity: 0, x: -60, rotate: -10, scale: 0.92 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-5 -translate-x-1/2 lg:left-[48%]"
            >
              <BookCover title={active.title} author={active.author} cover={active.cover} size="lg" />
            </motion.div>
          </AnimatePresence>

          {books.map((book, bookIndex) => {
            const offset = bookIndex - index;
            if (bookIndex === index) return null;
            return (
              <motion.div
                key={book.id}
                animate={{
                  x: 110 + offset * 18,
                  y: 88 + Math.abs(offset) * 16,
                  rotate: 9 + offset * 5,
                  scale: 0.72,
                  opacity: 0.58,
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="absolute left-1/2 top-12 hidden -translate-x-1/2 sm:block"
              >
                <BookCover title={book.title} author={book.author} cover={book.cover} size="md" />
              </motion.div>
            );
          })}

          <motion.div
            key={`${active.id}-info`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="premium-panel absolute bottom-4 left-1/2 w-[min(92vw,28rem)] -translate-x-1/2 rounded-md p-5 lg:left-auto lg:right-0 lg:translate-x-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{active.category}</p>
                <h2 className="mt-2 font-serif text-2xl leading-tight text-primary">{active.title}</h2>
                <p className="mt-1 text-sm text-muted-ink">by {active.author}</p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-sm font-semibold text-cream">
                <Star size={15} fill="currentColor" />
                {active.rating}
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="font-serif text-3xl text-primary">{formatCurrency(active.price)}</span>
              <div className="flex gap-2">
                <Button type="button" variant="secondary" className="min-h-10 px-3" onClick={() => goTo(-1)} aria-label="Previous book">
                  <ChevronLeft size={18} />
                </Button>
                <Button type="button" variant="secondary" className="min-h-10 px-3" onClick={() => goTo(1)} aria-label="Next book">
                  <ChevronRight size={18} />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
