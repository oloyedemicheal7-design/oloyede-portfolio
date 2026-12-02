"use client";

import Link from "next/link";
import { useRef, type ComponentProps, type ReactNode } from "react";
import { useUI } from "@/components/providers/ui-provider";

interface TransitionLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  href: string;
  image: string;
  title: string;
  children: ReactNode;
}

export function TransitionLink({
  href,
  image,
  title,
  children,
  onClick,
  ...props
}: TransitionLinkProps) {
  const { startProjectTransition } = useUI();
  const ref = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      {...props}
      ref={ref}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        if (!ref.current) return;
        event.preventDefault();
        const card = ref.current.closest<HTMLElement>("[data-transition-card]");
        const imageElement = card?.querySelector<HTMLImageElement>("img");
        const rect = (imageElement ?? ref.current).getBoundingClientRect();
        startProjectTransition(href, image, title, {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        });
      }}
    >
      {children}
    </Link>
  );
}
