import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { Badge } from "@/components/ui/badge";

export default function AdminPage() {
  return (
    <>
      <section className="border-b border-primary/10 bg-cream/45 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Badge>Admin</Badge>
          <h1 className="mt-5 font-serif text-5xl leading-tight text-primary sm:text-6xl">Bookstore operations.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-ink">
            Catalog controls, inventory editing, and order status management.
          </p>
        </div>
      </section>
      <AdminDashboard />
    </>
  );
}
