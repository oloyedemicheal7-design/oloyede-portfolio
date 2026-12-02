"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowRight, Download } from "lucide-react";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { cn } from "@/lib/utils";

type Variant = "primary" | "glass" | "outline" | "ghost";

interface ActionProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  download?: boolean;
  arrow?: "up" | "right" | "none" | "download";
  magnetic?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  primary: "btn btn-primary",
  glass: "btn btn-glass",
  outline: "btn btn-outline",
  ghost:
    "group inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]",
};

export function Action({
  href,
  children,
  variant = "primary",
  className,
  external,
  download,
  arrow = "up",
  magnetic = true,
  onClick,
  ariaLabel,
}: ActionProps) {
  const content = (
    <>
      <span>{children}</span>
      {arrow === "up" && (
        <ArrowUpRight
          size={15}
          className="transition-transform duration-500 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5"
        />
      )}
      {arrow === "right" && (
        <ArrowRight
          size={15}
          className="transition-transform duration-500 group-hover/action:translate-x-1"
        />
      )}
      {arrow === "download" && <Download size={14} />}
    </>
  );

  const inner = (
    <span className={cn("group/action inline-flex items-center gap-2", variant === "ghost" && "gap-2")}>
      {content}
    </span>
  );

  const classes = cn(variants[variant], className);

  const link = external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label={ariaLabel}
      data-cursor={variant === "primary" ? "Open" : undefined}
    >
      {inner}
    </a>
  ) : download ? (
    <a href={href} download className={classes} aria-label={ariaLabel}>
      {inner}
    </a>
  ) : href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") ? (
    <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {inner}
    </Link>
  );

  if (!magnetic) return link;
  return <Magnetic>{link}</Magnetic>;
}

export function TextLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("link-underline group inline-flex items-center gap-1.5", className)}
      >
        {children}
        <ArrowUpRight size={13} />
      </a>
    );
  }
  return (
    <Link href={href} className={cn("link-underline group inline-flex items-center gap-1.5", className)}>
      {children}
      <ArrowRight size={13} className="transition-transform duration-500 group-hover:translate-x-0.5" />
    </Link>
  );
}
