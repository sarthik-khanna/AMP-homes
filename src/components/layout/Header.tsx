"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useFocusTrap } from "@/components/ui/useFocusTrap";
import { NAV, SITE, type NavItem } from "@/lib/site";

const SCROLL_THRESHOLD = 24;

function isActive(pathname: string, item: NavItem): boolean {
  if (item.children) return item.children.some((c) => c.href === pathname);
  return pathname === item.href;
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openPath, setOpenPath] = useState(pathname);
  const shellRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu whenever the route changes.
  if (openPath !== pathname) {
    setOpenPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SCROLL_THRESHOLD);
      setHidden(y > 480 && y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFocusTrap(shellRef, menuOpen, toggleRef);

  // The menu is hidden at xl+, so close it if the viewport grows past that width.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const solid = scrolled && !menuOpen;

  return (
    <div ref={shellRef}>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,box-shadow] duration-700 ease-luxe",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
          solid ? "bg-bone/90 text-ink shadow-[0_1px_0_rgba(21,19,15,0.08)] backdrop-blur-xl" : "text-bone",
        )}
      >
        <div
          className={clsx(
            "hidden overflow-hidden border-b transition-[max-height,opacity] duration-700 ease-luxe lg:block",
            solid ? "max-h-0 border-transparent opacity-0" : "max-h-12 border-bone/10 opacity-100",
          )}
        >
          <div className="container-luxe flex h-11 items-center justify-between text-xs tracking-wide text-bone/70">
            <p>Sydney custom home builders · {SITE.address.suburb}, {SITE.address.state}</p>
            <div className="flex items-center gap-6">
              {SITE.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-2 transition-colors hover:text-bone">
                  <Phone aria-hidden className="size-3.5" /> {p.display}
                </a>
              ))}
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 transition-colors hover:text-bone">
                <Mail aria-hidden className="size-3.5" /> {SITE.email}
              </a>
            </div>
          </div>
        </div>

        <div className="container-luxe flex h-20 items-center justify-between gap-6">
          <Logo tone={solid ? "ink" : "bone"} className="h-11 lg:h-12" priority />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV.filter((n) => n.href !== "/contact").map((item) => (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={clsx(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-[0.8rem] font-medium tracking-wide transition-colors duration-300",
                      isActive(pathname, item) ? "text-bronze" : "hover:text-bronze",
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown aria-hidden className="size-3.5 transition-transform group-hover:rotate-180" />
                    )}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-500 ease-luxe group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="overflow-hidden rounded-2xl bg-bone p-2 text-ink shadow-2xl shadow-ink/15 ring-1 ring-ink/5">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={pathname === child.href ? "page" : undefined}
                              className="block rounded-xl px-4 py-3 transition-colors hover:bg-stone"
                            >
                              <span className="block font-display text-xl">{child.label}</span>
                              <span className="block text-xs text-ink/55">{child.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={clsx(
                "hidden rounded-full px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 sm:inline-flex",
                solid ? "bg-ink text-bone hover:bg-bronze" : "bg-bone text-ink hover:bg-bronze hover:text-bone",
              )}
            >
              Free Quote
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-12 place-items-center rounded-full border border-current/20 transition-colors hover:border-bronze hover:text-bronze xl:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <MobileMenu pathname={pathname} onNavigate={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

function MobileMenu({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  const links: ReadonlyArray<{ label: string; href: string }> = NAV.flatMap(
    (item): ReadonlyArray<{ label: string; href: string }> => item.children ?? [item],
  );
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink pt-28 text-bone xl:hidden"
    >
      <nav aria-label="Mobile" className="container-luxe flex-1">
        <ul className="divide-y divide-bone/10 border-y border-bone/10">
          {links.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={pathname === link.href ? "page" : undefined}
                className={clsx(
                  "flex items-baseline justify-between py-4 font-display text-3xl sm:text-4xl",
                  pathname === link.href ? "text-bronze-light" : "hover:text-bronze-light",
                )}
              >
                {link.label}
                <span className="font-sans text-xs text-bone/40">{String(i + 1).padStart(2, "0")}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
      <div className="container-luxe flex flex-wrap items-end justify-between gap-6 py-10 text-sm text-bone/70">
        <div className="space-y-1">
          {SITE.phones.map((p) => (
            <a key={p.href} href={p.href} className="block hover:text-bone">
              {p.display}
            </a>
          ))}
          <a href={`mailto:${SITE.email}`} className="block hover:text-bone">
            {SITE.email}
          </a>
        </div>
        <SocialLinks />
      </div>
    </motion.div>
  );
}
