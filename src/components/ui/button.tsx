import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-cream shadow-[0_12px_28px_rgba(74,44,42,0.24)] hover:bg-[#3a211f]",
  secondary:
    "border border-primary/15 bg-cream/80 text-primary hover:border-primary/35 hover:bg-white",
  gold:
    "bg-accent text-primary shadow-[0_12px_24px_rgba(201,166,107,0.3)] hover:bg-[#d6b77a]",
  ghost: "text-primary hover:bg-primary/[0.07]",
};

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: keyof typeof variants;
};

type LinkButtonProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: keyof typeof variants;
  children: ReactNode;
};

export function buttonStyles(variant: keyof typeof variants = "primary", className?: string) {
  return cn(
    "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition",
    variants[variant],
    className,
  );
}

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return <button className={buttonStyles(variant, className)} {...props} />;
}

export function LinkButton({ className, variant = "primary", ...props }: LinkButtonProps) {
  return <Link className={buttonStyles(variant, className)} {...props} />;
}
