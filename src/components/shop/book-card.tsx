"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import Link from "next/link";
import { BookCover } from "@/components/ui/book-cover";
import { LinkButton } from "@/components/ui/button";
import type { Book } from "@/lib/books";
import { formatCurrency } from "@/lib/books";

export function BookCard({ book }: { book: Book }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group overflow-hidden rounded-md border border-primary/10 bg-cream/78 shadow-card"
    >
      <Link href={`/books/${book.slug}`} className="block">
        <div className="flex min-h-72 items-center justify-center bg-gradient-to-br from-primary/[0.08] via-accent/10 to-sage/10 p-8">
          <BookCover title={book.title} author={book.author} cover={book.cover} size="md" className="transition duration-300 group-hover:rotate-[-2deg]" />
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{book.category}</p>
          <span className="flex items-center gap-1 text-sm font-semibold text-primary">
            <Star size={15} fill="currentColor" />
            {book.rating}
          </span>
        </div>
        <Link href={`/books/${book.slug}`}>
          <h3 className="mt-3 font-serif text-2xl leading-tight text-primary transition group-hover:text-[#2f1917]">
            {book.title}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-muted-ink">by {book.author}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="font-serif text-2xl text-primary">{formatCurrency(book.price)}</p>
            {book.compareAt ? (
              <p className="text-xs font-semibold text-muted-ink line-through">{formatCurrency(book.compareAt)}</p>
            ) : null}
          </div>
          <LinkButton href="/cart" variant="gold" className="min-h-10 px-3" aria-label={`Add ${book.title} to cart`}>
            <ShoppingBag size={17} />
          </LinkButton>
        </div>
      </div>
    </motion.article>
  );
}
