import { CreditCard, MapPin, Package, Settings, UserRound } from "lucide-react";
import { BookCover } from "@/components/ui/book-cover";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { books, formatCurrency } from "@/lib/books";

const orders = [
  {
    id: "THQ-2048",
    date: "Apr 24, 2026",
    status: "In transit",
    total: 96,
    items: ["Between Ink and Stars", "The Gold Thread"],
  },
  {
    id: "THQ-1982",
    date: "Mar 18, 2026",
    status: "Delivered",
    total: 44,
    items: ["Atlas of Silent Cities"],
  },
  {
    id: "THQ-1775",
    date: "Feb 03, 2026",
    status: "Delivered",
    total: 63,
    items: ["Saffron Moon", "Machine Gardens"],
  },
];

export default function ProfilePage() {
  const favorite = books[0];

  return (
    <>
      <section className="border-b border-primary/10 bg-cream/45 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Badge>Profile</Badge>
          <h1 className="mt-5 font-serif text-5xl leading-tight text-primary sm:text-6xl">Your Thaqib shelf.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-ink">
            Orders, account details, and saved preferences in one calm workspace.
          </p>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[21rem_1fr]">
          <aside className="premium-panel rounded-md p-6">
            <div className="flex items-center gap-4">
              <span className="flex size-16 items-center justify-center rounded-md bg-primary text-accent">
                <UserRound size={28} />
              </span>
              <div>
                <h2 className="font-serif text-3xl text-primary">Noura Almasri</h2>
                <p className="text-sm text-muted-ink">reader@thaqib.books</p>
              </div>
            </div>

            <div className="mt-8 grid gap-3">
              {[
                [MapPin, "Shipping", "Riyadh, Saudi Arabia"],
                [CreditCard, "Payment", "Visa ending 2048"],
                [Settings, "Preference", "Hardcover first"],
              ].map(([Icon, title, value]) => {
                const DetailIcon = Icon as typeof MapPin;
                return (
                  <div key={String(title)} className="rounded-md border border-primary/10 bg-background/70 p-4">
                    <DetailIcon size={18} className="text-accent" />
                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">{String(title)}</p>
                    <p className="mt-1 font-semibold text-primary">{String(value)}</p>
                  </div>
                );
              })}
            </div>
          </aside>

          <div className="grid gap-8">
            <section className="rounded-md border border-primary/10 bg-cream/78 p-6 shadow-card">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Orders</p>
                  <h2 className="mt-2 font-serif text-4xl text-primary">Recent purchases</h2>
                </div>
                <Button type="button" variant="secondary">
                  Export invoices
                </Button>
              </div>

              <div className="mt-6 overflow-hidden rounded-md border border-primary/10">
                {orders.map((order) => (
                  <div key={order.id} className="grid gap-4 border-b border-primary/10 bg-background/75 p-4 last:border-b-0 md:grid-cols-[1fr_1fr_auto] md:items-center">
                    <div>
                      <p className="font-semibold text-primary">{order.id}</p>
                      <p className="mt-1 text-sm text-muted-ink">{order.date}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">{order.items.join(", ")}</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-muted-ink">
                        <Package size={15} />
                        {order.status}
                      </p>
                    </div>
                    <p className="font-serif text-2xl text-primary">{formatCurrency(order.total)}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-6 rounded-md border border-primary/10 bg-primary p-6 text-cream shadow-card md:grid-cols-[auto_1fr_auto] md:items-center">
              <BookCover title={favorite.title} author={favorite.author} cover={favorite.cover} size="sm" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Saved pick</p>
                <h2 className="mt-2 font-serif text-4xl">{favorite.title}</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-cream/75">{favorite.description}</p>
              </div>
              <Button type="button" variant="gold">
                Move to cart
              </Button>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
