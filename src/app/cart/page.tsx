import { CartItems } from "@/components/cart/cart-items";
import { Badge } from "@/components/ui/badge";

export default function CartPage() {
  return (
    <>
      <section className="border-b border-primary/10 bg-cream/45 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Badge>Cart</Badge>
          <h1 className="mt-5 font-serif text-5xl leading-tight text-primary sm:text-6xl">Review your order.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-ink">
            Fine editions, protected packaging, and a clean checkout path.
          </p>
        </div>
      </section>
      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <CartItems />
        </div>
      </section>
    </>
  );
}
