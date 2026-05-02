import { ShopExperience } from "@/components/shop/shop-experience";
import { Badge } from "@/components/ui/badge";
import { books } from "@/lib/books";

export default function ShopPage() {
  return (
    <>
      <section className="border-b border-primary/10 bg-cream/45 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Badge>Shop</Badge>
          <div className="mt-5 grid gap-5 lg:grid-cols-[0.8fr_1fr] lg:items-end">
            <h1 className="font-serif text-5xl leading-tight text-primary sm:text-6xl">Curated books for every shelf.</h1>
            <p className="max-w-2xl text-base leading-7 text-muted-ink lg:justify-self-end">
              Focused reads across literature, design, history, business, poetry, and technology.
            </p>
          </div>
        </div>
      </section>
      <ShopExperience books={books} />
    </>
  );
}
