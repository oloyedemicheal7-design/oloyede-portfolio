"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Copy, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { Tilt } from "@/components/ui/tilt";
import { TransitionLink } from "@/components/ui/transition-link";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  return <motion.div className="reading-bar" style={{ scaleX }} aria-hidden />;
}

export function CaseTOC({
  sections,
  title,
}: {
  sections: { id: string; label: string }[];
  title: string;
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -64% 0px", threshold: [0, 0.2, 0.6] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* ignore */
    }
  };

  return (
    <aside className="hidden h-full lg:block">
      <div className="sticky top-28 space-y-8">
        <div>
          <p className="label mb-3">On this page</p>
          <nav aria-label="Case study contents" className="border-l border-[var(--line)] pl-3.5">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="toc-link"
                data-active={active === section.id}
              >
                <span className="font-mono text-[8px] text-[var(--faint)]">
                  {String(sections.indexOf(section) + 1).padStart(2, "0")}
                </span>
                {section.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-[var(--line)] pt-5">
          <p className="label mb-2">Case study</p>
          <p className="text-[12px] leading-relaxed text-[var(--muted)]">{title}</p>
        </div>

        <button
          type="button"
          onClick={() => void copy()}
          className="group flex items-center gap-2 text-[11px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] transition-colors group-hover:border-[var(--accent)]">
            <Copy size={11} />
          </span>
          {copied ? "Link copied" : "Copy link to case"}
        </button>
      </div>
    </aside>
  );
}

export function MobileTOC({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <div className="no-scrollbar sticky top-[78px] z-30 -mx-5 mt-8 flex gap-2 overflow-x-auto border-y border-[var(--line)] bg-[var(--bg)]/85 px-5 py-2.5 backdrop-blur-xl lg:hidden">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="shrink-0 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]"
        >
          {section.label}
        </a>
      ))}
    </div>
  );
}

export function ProjectGallery({
  images,
  columns = 2,
}: {
  images: ProjectImage[];
  columns?: 1 | 2;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  useFocusTrap(index !== null, lightboxRef, closeRef);
  const reduce = useReducedMotion();

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((current) => (current === null ? 0 : (current + 1) % images.length)),
    [images.length],
  );
  const previous = useCallback(
    () =>
      setIndex((current) =>
        current === null ? 0 : (current - 1 + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [index, close, next, previous]);

  return (
    <>
      <div className="gallery-grid" data-columns={columns}>
        {images.map((image, imageIndex) => (
          <Tilt
            key={`${image.src}-${imageIndex}`}
            max={1.6}
            className="gallery-item"
            data-span={image.span}
          >
            <button
              type="button"
              className="group relative block w-full overflow-hidden border border-[var(--line)] bg-[var(--bg-deep)] text-left"
              onClick={() => setIndex(imageIndex)}
              aria-label={`Open image ${imageIndex + 1} of ${images.length}: ${image.alt}`}
              data-cursor="Expand"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              {image.caption && (
                <span className="flex items-center justify-between gap-4 border-t border-[var(--line)] bg-[var(--bg)]/85 px-3.5 py-2.5 text-[10.5px] leading-snug text-[var(--muted)] backdrop-blur-md">
                  {image.caption}
                  <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--faint)]">
                    Expand
                  </span>
                </span>
              )}
            </button>
          </Tilt>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[290] flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <button
              type="button"
              className="lightbox-backdrop absolute inset-0"
              onClick={close}
              aria-label="Close lightbox"
              tabIndex={-1}
            />
            <motion.div
              key={index}
              ref={lightboxRef}
              initial={reduce ? false : { opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-[1400px] flex-col items-center"
              onTouchStart={(event) => {
                touchStartX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                if (touchStartX.current === null) return;
                const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) < 45) return;
                if (delta > 0) previous();
                else next();
              }}
            >
              <div className="relative max-h-[68vh] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[index].src}
                  alt={images[index].alt}
                  className="lightbox-image mx-auto"
                />
              </div>
              <div className="mt-3 flex w-full max-w-3xl items-center justify-between gap-4 text-white/70">
                <p className="text-[11px] leading-relaxed">
                  {images[index].caption ?? images[index].alt}
                </p>
                <span className="shrink-0 font-mono text-[9px] tracking-[0.12em]">
                  {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                </span>
              </div>
              <div className="no-scrollbar mt-3 flex w-full max-w-3xl gap-1.5 overflow-x-auto">
                {images.map((image, imageIndex) => (
                  <button
                    key={`thumb-${image.src}-${imageIndex}`}
                    type="button"
                    onClick={() => setIndex(imageIndex)}
                    className={cn(
                      "relative h-10 w-14 shrink-0 overflow-hidden rounded-md border transition-all",
                      imageIndex === index
                        ? "border-white ring-1 ring-white/50"
                        : "border-white/20 opacity-55 hover:opacity-100",
                    )}
                    aria-label={`View image ${imageIndex + 1}: ${image.alt}`}
                    aria-current={imageIndex === index ? "true" : undefined}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
              <div className="absolute -top-12 right-0 flex items-center gap-2">
                <button
                  type="button"
                  onClick={previous}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white hover:text-black"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white hover:text-black"
                  aria-label="Next image"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white hover:text-black"
                  aria-label="Close lightbox"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function BackLink() {
  return (
    <Link
      href="/work"
      className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
    >
      <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
      All work
    </Link>
  );
}

export function NextProjectLink({
  href,
  title,
  image,
  industry,
}: {
  href: string;
  title: string;
  image: string;
  industry: string;
}) {
  return (
    <TransitionLink
      href={href}
      image={image}
      title={title}
      className={cn("group relative block overflow-hidden border-y border-[var(--line)]")}
      data-cursor="Next case"
      data-transition-card
    >
      <div className="relative min-h-[300px] md:min-h-[420px]">
        <Image
          src={image}
          alt={`${title} — next case study`}
          fill
          sizes="100vw"
          className="object-cover object-top opacity-50 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03] group-hover:opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-[var(--bg)]/70 to-transparent" />
        <div className="relative flex min-h-[300px] flex-col justify-between p-6 md:min-h-[420px] md:p-10">
          <div className="flex items-center justify-between">
            <span className="label">Next case study</span>
            <span className="rounded-full border border-[var(--line-strong)] p-2 transition-all duration-500 group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)]">
              <ArrowRight size={16} />
            </span>
          </div>
          <div>
            <p className="label mb-2">{industry}</p>
            <h2 className="editorial-title max-w-3xl text-[clamp(2.2rem,5vw,4.6rem)]">{title}</h2>
          </div>
        </div>
      </div>
    </TransitionLink>
  );
}
