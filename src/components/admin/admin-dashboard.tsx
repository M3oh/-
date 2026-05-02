"use client";

import { motion } from "framer-motion";
import { ClipboardList, Pencil, Plus, Save, Trash2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { BookCover } from "@/components/ui/book-cover";
import { Button } from "@/components/ui/button";
import type { Book } from "@/lib/books";
import { books as seedBooks, categories, formatCurrency } from "@/lib/books";

type DraftBook = {
  title: string;
  author: string;
  category: string;
  price: string;
  inventory: string;
};

const emptyDraft: DraftBook = {
  title: "",
  author: "",
  category: "Literary Fiction",
  price: "",
  inventory: "",
};

const adminOrders = [
  { id: "THQ-2048", customer: "Noura Almasri", items: 2, total: 96, status: "In transit" },
  { id: "THQ-2049", customer: "Omar K.", items: 1, total: 39, status: "Processing" },
  { id: "THQ-2050", customer: "Sara M.", items: 4, total: 132, status: "Packed" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function AdminDashboard() {
  const [managedBooks, setManagedBooks] = useState<Book[]>(seedBooks);
  const [draft, setDraft] = useState<DraftBook>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [orders, setOrders] = useState(adminOrders);

  const catalogValue = useMemo(
    () => managedBooks.reduce((sum, book) => sum + book.price * book.inventory, 0),
    [managedBooks],
  );

  const submitBook = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.author.trim() || !draft.price.trim()) return;

    if (editingId) {
      setManagedBooks((current) =>
        current.map((book) =>
          book.id === editingId
            ? {
                ...book,
                title: draft.title,
                author: draft.author,
                category: draft.category,
                price: Number(draft.price),
                inventory: Number(draft.inventory || 0),
              }
            : book,
        ),
      );
      setEditingId(null);
      setDraft(emptyDraft);
      return;
    }

    const newBook: Book = {
      id: `b-${Date.now()}`,
      slug: slugify(draft.title) || `book-${Date.now()}`,
      title: draft.title,
      author: draft.author,
      category: draft.category,
      price: Number(draft.price),
      rating: 4.5,
      pages: 240,
      format: "Hardcover",
      language: "English",
      published: "2026",
      description: "A newly added title in the Thaqib catalog.",
      quote: "A strong addition to the collection.",
      tags: ["New arrival"],
      inventory: Number(draft.inventory || 0),
      cover: {
        from: "#4A2C2A",
        via: "#735046",
        to: "#C9A66B",
        foil: "#F5E9DC",
      },
    };

    setManagedBooks((current) => [newBook, ...current]);
    setDraft(emptyDraft);
  };

  const editBook = (book: Book) => {
    setEditingId(book.id);
    setDraft({
      title: book.title,
      author: book.author,
      category: book.category,
      price: String(book.price),
      inventory: String(book.inventory),
    });
  };

  const deleteBook = (bookId: string) => {
    setManagedBooks((current) => current.filter((book) => book.id !== bookId));
    if (editingId === bookId) {
      setEditingId(null);
      setDraft(emptyDraft);
    }
  };

  const updateOrderStatus = (orderId: string, status: string) => {
    setOrders((current) => current.map((order) => (order.id === orderId ? { ...order, status } : order)));
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[24rem_1fr] lg:px-8 lg:py-14">
      <aside className="grid gap-5">
        <div className="premium-panel rounded-md p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Catalog</p>
          <h2 className="mt-2 font-serif text-4xl text-primary">{managedBooks.length} books</h2>
          <p className="mt-2 text-sm text-muted-ink">{formatCurrency(catalogValue)} in available inventory</p>
        </div>

        <form onSubmit={submitBook} className="rounded-md border border-primary/10 bg-cream/78 p-6 shadow-card">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-3xl text-primary">{editingId ? "Edit book" : "Add book"}</h2>
            <span className="flex size-10 items-center justify-center rounded-md bg-primary text-accent">
              {editingId ? <Pencil size={18} /> : <Plus size={18} />}
            </span>
          </div>

          <div className="mt-6 grid gap-4">
            <AdminInput label="Title" value={draft.title} onChange={(value) => setDraft((current) => ({ ...current, title: value }))} />
            <AdminInput label="Author" value={draft.author} onChange={(value) => setDraft((current) => ({ ...current, author: value }))} />
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">Category</span>
              <select
                value={draft.category}
                onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
                className="focus-ring mt-2 min-h-12 w-full rounded-md border border-primary/12 bg-background px-4 text-sm font-semibold text-primary"
              >
                {categories
                  .filter((category) => category !== "All")
                  .map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <AdminInput label="Price" type="number" value={draft.price} onChange={(value) => setDraft((current) => ({ ...current, price: value }))} />
              <AdminInput label="Stock" type="number" value={draft.inventory} onChange={(value) => setDraft((current) => ({ ...current, inventory: value }))} />
            </div>
          </div>

          <Button type="submit" variant="primary" className="mt-6 w-full">
            {editingId ? <Save size={18} /> : <Plus size={18} />}
            {editingId ? "Save changes" : "Add book"}
          </Button>
        </form>
      </aside>

      <div className="grid gap-8">
        <section className="rounded-md border border-primary/10 bg-cream/78 p-5 shadow-card">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Books</p>
              <h2 className="mt-2 font-serif text-4xl text-primary">Manage catalog</h2>
            </div>
            <p className="text-sm text-muted-ink">Add, edit, and remove inventory.</p>
          </div>

          <div className="mt-6 grid gap-4">
            {managedBooks.map((book) => (
              <motion.div
                layout
                key={book.id}
                className="grid gap-4 rounded-md border border-primary/10 bg-background/75 p-4 md:grid-cols-[6rem_1fr_auto] md:items-center"
              >
                <div className="flex justify-center">
                  <BookCover title={book.title} author={book.author} cover={book.cover} size="sm" className="w-20" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{book.category}</p>
                  <h3 className="mt-1 font-serif text-2xl text-primary">{book.title}</h3>
                  <p className="mt-1 text-sm text-muted-ink">
                    {book.author} - {formatCurrency(book.price)} - {book.inventory} in stock
                  </p>
                </div>
                <div className="flex gap-2 md:justify-end">
                  <Button type="button" variant="secondary" className="min-h-10 px-3" onClick={() => editBook(book)} aria-label={`Edit ${book.title}`}>
                    <Pencil size={16} />
                  </Button>
                  <Button type="button" variant="secondary" className="min-h-10 px-3" onClick={() => deleteBook(book.id)} aria-label={`Delete ${book.title}`}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="rounded-md border border-primary/10 bg-cream/78 p-5 shadow-card">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-primary text-accent">
              <ClipboardList size={19} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Orders</p>
              <h2 className="font-serif text-4xl text-primary">Manage orders</h2>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-md border border-primary/10">
            {orders.map((order) => (
              <div key={order.id} className="grid gap-4 border-b border-primary/10 bg-background/75 p-4 last:border-b-0 md:grid-cols-[1fr_1fr_auto_auto] md:items-center">
                <div>
                  <p className="font-semibold text-primary">{order.id}</p>
                  <p className="text-sm text-muted-ink">{order.customer}</p>
                </div>
                <p className="text-sm text-muted-ink">{order.items} item{order.items === 1 ? "" : "s"}</p>
                <p className="font-serif text-2xl text-primary">{formatCurrency(order.total)}</p>
                <select
                  value={order.status}
                  onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                  className="focus-ring min-h-11 rounded-md border border-primary/12 bg-cream px-3 text-sm font-semibold text-primary"
                  aria-label={`Status for ${order.id}`}
                >
                  <option>Processing</option>
                  <option>Packed</option>
                  <option>In transit</option>
                  <option>Delivered</option>
                </select>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function AdminInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "number";
}) {
  return (
    <label>
      <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring mt-2 min-h-12 w-full rounded-md border border-primary/12 bg-background px-4 text-sm text-primary"
      />
    </label>
  );
}
