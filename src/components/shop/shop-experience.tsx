"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { BookCard } from "@/components/shop/book-card";
import { Button } from "@/components/ui/button";
import type { Book } from "@/lib/books";
import { categories } from "@/lib/books";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export function ShopExperience({ books }: { books: Book[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortKey>("featured");

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return books
      .filter((book) => {
        const matchesCategory = category === "All" || book.category === category;
        const matchesQuery =
          !normalizedQuery ||
          [book.title, book.author, book.category, ...book.tags].some((value) =>
            value.toLowerCase().includes(normalizedQuery),
          );

        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        if (sort === "price-asc") return a.price - b.price;
        if (sort === "price-desc") return b.price - a.price;
        if (sort === "rating") return b.rating - a.rating;
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      });
  }, [books, category, query, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="premium-panel rounded-md p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="focus-within:ring-accent/50 flex min-h-12 items-center gap-3 rounded-md border border-primary/12 bg-cream px-4 ring-0 transition focus-within:ring-2">
            <Search size={19} className="text-muted-ink" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, author, category"
              className="w-full bg-transparent text-sm text-primary outline-none placeholder:text-muted-ink/65"
            />
          </label>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="flex min-h-12 items-center gap-3 rounded-md border border-primary/12 bg-cream px-4">
              <SlidersHorizontal size={18} className="text-muted-ink" />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="bg-transparent text-sm font-semibold text-primary outline-none"
                aria-label="Sort books"
              >
                <option value="featured">Featured first</option>
                <option value="rating">Highest rated</option>
                <option value="price-asc">Price low to high</option>
                <option value="price-desc">Price high to low</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => (
            <Button
              key={item}
              type="button"
              variant={category === item ? "primary" : "secondary"}
              className="min-h-10 shrink-0 px-4 text-xs"
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-ink">
          {filteredBooks.length} result{filteredBooks.length === 1 ? "" : "s"}
        </p>
        <p className="hidden text-sm text-muted-ink sm:block">Fresh arrivals and enduring favorites</p>
      </div>

      <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredBooks.map((book) => (
            <motion.div
              layout
              key={book.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className={cn(filteredBooks.length === 1 && "max-w-md")}
            >
              <BookCard book={book} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredBooks.length === 0 ? (
        <div className="mt-10 rounded-md border border-primary/10 bg-cream/75 p-10 text-center">
          <h2 className="font-serif text-3xl text-primary">No books found</h2>
          <p className="mt-3 text-sm text-muted-ink">Try another search or category.</p>
        </div>
      ) : null}
    </div>
  );
}
