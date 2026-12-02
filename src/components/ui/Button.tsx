"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the arrow glyph (slides on hover) */
  arrow?: boolean;
  /** Disable magnetic hover (e.g. inside dense lists) */
  magnetic?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = ButtonBaseProps &
  (
    | ({ href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">)
    | ({ href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">)
  );

const base =
  "group relative inline-flex items-center gap-2.5 rounded-pill font-medium " +
  "transition-colors duration-500 ease-out-expo whitespace-nowrap";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-cream text-bark shadow-(--shadow-sticker) hover:bg-rose hover:text-cream",
  outline:
    "border border-cream/25 text-cream hover:border-cream hover:bg-cream hover:text-bark",
  ghost: "text-cream hover:text-rose px-0",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

/**
 * The site's single button. Renders a Next <Link> when `href` is given,
 * otherwise a <button>. Magnetic by default.
 */
export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  magnetic = true,
  children,
  className,
  ...rest
}: ButtonProps) {
  const classes = cn(
    base,
    variants[variant],
    variant !== "ghost" && sizes[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <HiArrowUpRight
          aria-hidden
          className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  const element =
    "href" in rest && rest.href !== undefined ? (
      <Link {...rest} className={classes}>
        {content}
      </Link>
    ) : (
      <button {...(rest as ComponentPropsWithoutRef<"button">)} className={classes}>
        {content}
      </button>
    );

  return magnetic ? <Magnetic strength={0.25}>{element}</Magnetic> : element;
}
