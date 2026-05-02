"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, LayoutDashboard, Menu, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/profile", label: "Profile" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-[#f8efe5]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Thaqib home">
          <span className="flex size-11 items-center justify-center rounded-md bg-primary text-accent shadow-[0_10px_24px_rgba(74,44,42,0.22)]">
            <BookOpen size={22} />
          </span>
          <span>
            <span className="block font-serif text-2xl leading-none text-primary">Thaqib</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted-ink">Bookstore</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-semibold text-muted-ink transition hover:bg-primary/[0.07] hover:text-primary",
                  active && "bg-primary/[0.08] text-primary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LinkButton href="/login" variant="secondary" className="min-h-10 px-4">
            <UserRound size={17} />
            Login
          </LinkButton>
          <LinkButton href="/cart" variant="gold" className="min-h-10 px-4">
            <ShoppingBag size={17} />
            Cart
          </LinkButton>
        </div>

        <Button
          type="button"
          variant="secondary"
          className="min-h-10 px-3 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-primary/10 bg-[#f8efe5]"
          >
            <div className="mx-auto grid max-w-7xl gap-2 px-4 py-4 sm:px-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-primary hover:bg-primary/[0.07]"
                >
                  {item.label}
                  {item.href === "/admin" ? <LayoutDashboard size={17} /> : null}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <LinkButton href="/login" variant="secondary" onClick={() => setOpen(false)}>
                  <UserRound size={17} />
                  Login
                </LinkButton>
                <LinkButton href="/cart" variant="gold" onClick={() => setOpen(false)}>
                  <ShoppingBag size={17} />
                  Cart
                </LinkButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
