"use client";

import { motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { BookCover } from "@/components/ui/book-cover";
import { Button, LinkButton } from "@/components/ui/button";
import { books, formatCurrency } from "@/lib/books";

const initialItems = books.slice(0, 3).map((book, index) => ({
  book,
  quantity: index === 0 ? 2 : 1,
}));

export function CartItems() {
  const [items, setItems] = useState(initialItems);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
    const shipping = subtotal > 90 ? 0 : 8;
    const tax = subtotal * 0.07;

    return {
      subtotal,
      shipping,
      tax,
      total: subtotal + shipping + tax,
    };
  }, [items]);

  const updateQuantity = (bookId: string, delta: number) => {
    setItems((current) =>
      current.map((item) =>
        item.book.id === bookId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item,
      ),
    );
  };

  const removeItem = (bookId: string) => {
    setItems((current) => current.filter((item) => item.book.id !== bookId));
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl rounded-md border border-primary/10 bg-cream/75 p-10 text-center shadow-card">
        <h2 className="font-serif text-4xl text-primary">Your cart is empty</h2>
        <p className="mt-3 text-muted-ink">The best shelf starts with one good book.</p>
        <LinkButton href="/shop" className="mt-6">
          Browse books
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
      <div className="grid gap-4">
        {items.map((item) => (
          <motion.div
            layout
            key={item.book.id}
            className="grid gap-5 rounded-md border border-primary/10 bg-cream/80 p-4 shadow-card sm:grid-cols-[8rem_1fr_auto]"
          >
            <div className="flex justify-center rounded-md bg-primary/[0.06] p-4">
              <BookCover title={item.book.title} author={item.book.author} cover={item.book.cover} size="sm" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{item.book.category}</p>
              <h2 className="mt-2 font-serif text-3xl text-primary">{item.book.title}</h2>
              <p className="mt-1 text-sm text-muted-ink">by {item.book.author}</p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-ink">{item.book.description}</p>
            </div>

            <div className="flex flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
              <p className="font-serif text-2xl text-primary">{formatCurrency(item.book.price * item.quantity)}</p>
              <div className="flex items-center rounded-md border border-primary/12 bg-background">
                <Button type="button" variant="ghost" className="min-h-10 px-3" onClick={() => updateQuantity(item.book.id, -1)} aria-label="Decrease quantity">
                  <Minus size={16} />
                </Button>
                <span className="w-9 text-center text-sm font-bold text-primary">{item.quantity}</span>
                <Button type="button" variant="ghost" className="min-h-10 px-3" onClick={() => updateQuantity(item.book.id, 1)} aria-label="Increase quantity">
                  <Plus size={16} />
                </Button>
              </div>
              <Button type="button" variant="secondary" className="min-h-10 px-3" onClick={() => removeItem(item.book.id)} aria-label={`Remove ${item.book.title}`}>
                <Trash2 size={16} />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <aside className="premium-panel sticky top-28 rounded-md p-6">
        <h2 className="font-serif text-3xl text-primary">Order summary</h2>
        <div className="mt-6 grid gap-4 text-sm">
          <div className="flex justify-between gap-4 text-muted-ink">
            <span>Subtotal</span>
            <span className="font-semibold text-primary">{formatCurrency(totals.subtotal)}</span>
          </div>
          <div className="flex justify-between gap-4 text-muted-ink">
            <span>Shipping</span>
            <span className="font-semibold text-primary">{totals.shipping === 0 ? "Free" : formatCurrency(totals.shipping)}</span>
          </div>
          <div className="flex justify-between gap-4 text-muted-ink">
            <span>Tax</span>
            <span className="font-semibold text-primary">{formatCurrency(totals.tax)}</span>
          </div>
          <div className="border-t border-primary/10 pt-4">
            <div className="flex items-end justify-between gap-4">
              <span className="font-semibold text-primary">Total</span>
              <span className="font-serif text-4xl text-primary">{formatCurrency(totals.total)}</span>
            </div>
          </div>
        </div>
        <label className="mt-6 block">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">Promo code</span>
          <input
            className="focus-ring mt-2 min-h-12 w-full rounded-md border border-primary/12 bg-cream px-4 text-sm text-primary"
            placeholder="THAQIB10"
          />
        </label>
        <LinkButton href="/login" variant="primary" className="mt-5 w-full">
          Checkout
        </LinkButton>
        <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-muted-ink">
          <ShieldCheck size={16} className="text-sage" />
          Secure checkout ready
        </p>
      </aside>
    </div>
  );
}
