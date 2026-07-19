"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "Budget Planner", href: "#budget" },
  { label: "MCP", href: "#mcp" },
  { label: "Pricing", href: "#pricing" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line-subtle bg-page/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-14 max-w-content items-center justify-between px-5 lg:px-8">
        <Link href="/" aria-label="Winday Data home">
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-[14px] text-ink-secondary transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" href="#">
            Sign in
          </Button>
          <Button variant="primary" size="sm" href="#" arrow>
            Get started
          </Button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <Icon icon={open ? Cancel01Icon : Menu01Icon} size={20} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-line-subtle bg-page px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-[15px] text-ink-secondary hover:bg-surface-hover hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button variant="secondary" href="#">
                Sign in
              </Button>
              <Button variant="primary" href="#" arrow>
                Get started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
