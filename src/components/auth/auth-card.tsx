import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AuthCard({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";

  return (
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-md border border-primary/10 bg-cream/80 shadow-soft lg:grid-cols-[0.95fr_1.05fr]">
      <div className="bg-primary p-8 text-cream sm:p-10 lg:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Thaqib account</p>
        <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-6xl">
          {isLogin ? "Welcome back." : "Create your shelf."}
        </h1>
        <p className="mt-5 max-w-md text-base leading-7 text-cream/75">
          {isLogin
            ? "Return to saved books, order history, and a quieter way to shop."
            : "Save your favorite editions, track orders, and build a personal reading profile."}
        </p>
        <div className="mt-10 grid gap-3 text-sm text-cream/75">
          <span className="rounded-md border border-cream/12 bg-cream/8 p-4">Curated recommendations</span>
          <span className="rounded-md border border-cream/12 bg-cream/8 p-4">Order status and invoices</span>
          <span className="rounded-md border border-cream/12 bg-cream/8 p-4">Saved addresses and wishlists</span>
        </div>
      </div>

      <div className="p-8 sm:p-10 lg:p-12">
        <h2 className="font-serif text-4xl text-primary">{isLogin ? "Sign in" : "Register"}</h2>
        <p className="mt-2 text-sm text-muted-ink">
          {isLogin ? "Use your email and password." : "A few details and your account is ready."}
        </p>

        <form className="mt-8 grid gap-4">
          {!isLogin ? (
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">Full name</span>
              <span className="mt-2 flex min-h-12 items-center gap-3 rounded-md border border-primary/12 bg-background px-4">
                <UserRound size={18} className="text-muted-ink" />
                <input className="w-full bg-transparent text-sm outline-none" placeholder="Noura Almasri" />
              </span>
            </label>
          ) : null}

          <label>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">Email</span>
            <span className="mt-2 flex min-h-12 items-center gap-3 rounded-md border border-primary/12 bg-background px-4">
              <Mail size={18} className="text-muted-ink" />
              <input type="email" className="w-full bg-transparent text-sm outline-none" placeholder="reader@thaqib.books" />
            </span>
          </label>

          <label>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">Password</span>
            <span className="mt-2 flex min-h-12 items-center gap-3 rounded-md border border-primary/12 bg-background px-4">
              <LockKeyhole size={18} className="text-muted-ink" />
              <input type="password" className="w-full bg-transparent text-sm outline-none" placeholder="********" />
            </span>
          </label>

          {!isLogin ? (
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-ink">Confirm password</span>
              <span className="mt-2 flex min-h-12 items-center gap-3 rounded-md border border-primary/12 bg-background px-4">
                <LockKeyhole size={18} className="text-muted-ink" />
                <input type="password" className="w-full bg-transparent text-sm outline-none" placeholder="********" />
              </span>
            </label>
          ) : null}

          <Button type="button" variant="primary" className="mt-2 w-full">
            {isLogin ? "Sign in" : "Create account"}
            <ArrowRight size={18} />
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-ink">
          {isLogin ? "New to Thaqib?" : "Already have an account?"}{" "}
          <Link href={isLogin ? "/register" : "/login"} className="font-bold text-primary underline decoration-accent decoration-2 underline-offset-4">
            {isLogin ? "Create account" : "Sign in"}
          </Link>
        </p>
      </div>
    </div>
  );
}
