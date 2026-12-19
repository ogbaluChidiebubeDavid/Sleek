"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { SleekLogo } from "@/components/brand/SleekLogo";
import { ChannelButton } from "@/components/landing/ChannelButtons";
import { cn } from "@/lib/utils";

type SiteNavbarProps = {
  active?: "home" | "about" | "faq" | "contact" | "vendor";
};

const NAV_ITEMS = [
  { key: "home", label: "Home", href: "/" },
  { key: "about", label: "About Us", href: "/about" },
  { key: "faq", label: "FAQ", href: "/#faq" },
  { key: "vendor", label: "Vendor Portal", href: "/vendor/dashboard" },
] as const;

export function SiteNavbar({ active }: SiteNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-surface-default,#ffffff)]/95 backdrop-blur-md border-b border-[var(--color-border-default,#d5e0d6)]">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[20px]">
        {/* Brand Logo */}
        <Link href="/" aria-label="Sleek AI Home" className="shrink-0">
          <SleekLogo />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center justify-center gap-8 xl:gap-[36px] flex-1">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                className="flex flex-col items-center gap-1 py-1 group"
              >
                <span
                  className={cn(
                    "text-[16px] font-medium leading-[24px] whitespace-nowrap transition-colors",
                    isActive
                      ? "text-[var(--color-text-brand,#0b6b45)]"
                      : "text-[var(--color-text-primary,#0f2a1d)] group-hover:text-[var(--color-text-brand,#0b6b45)]"
                  )}
                >
                  {item.label}
                </span>
                <span
                  className={cn(
                    "h-[2px] w-[24px] rounded-[1px] transition-colors",
                    isActive
                      ? "bg-[var(--color-brand-primary,#0b6b45)]"
                      : "bg-transparent group-hover:bg-[var(--color-brand-tint,#ddf1e6)]"
                  )}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop Action CTAs */}
        <div className="hidden lg:flex items-center gap-[12px] shrink-0">
          <ChannelButton channel="whatsapp" size="md" />
          <ChannelButton channel="telegram" size="md" />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="flex size-11 items-center justify-center rounded-[12px] border border-[var(--color-border-default,#d5e0d6)] bg-white text-[var(--color-text-primary,#0f2a1d)] hover:bg-[var(--color-surface-subtle,#f4f7f3)] lg:hidden cursor-pointer touch-manipulation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[var(--color-border-default,#d5e0d6)] bg-[var(--color-surface-default,#ffffff)] px-5 py-6 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-[14px] px-4 py-3 text-[16px] font-medium transition-colors min-h-[44px]",
                    isActive
                      ? "bg-[var(--color-surface-brand-soft,#eef8f2)] text-[var(--color-text-brand,#0b6b45)]"
                      : "text-[var(--color-text-primary,#0f2a1d)] hover:bg-[var(--color-surface-subtle,#f4f7f3)]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="size-2 rounded-full bg-[var(--color-brand-primary,#0b6b45)]" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-[14px] px-4 py-3 text-[16px] font-medium transition-colors min-h-[44px]",
                active === "contact"
                  ? "bg-[var(--color-surface-brand-soft,#eef8f2)] text-[var(--color-text-brand,#0b6b45)]"
                  : "text-[var(--color-text-primary,#0f2a1d)] hover:bg-[var(--color-surface-subtle,#f4f7f3)]"
              )}
            >
              <span>Contact Us</span>
            </Link>

            <div className="pt-4 mt-2 border-t border-[var(--color-border-default,#d5e0d6)] flex flex-col gap-3">
              <ChannelButton channel="whatsapp" size="md" className="w-full" />
              <ChannelButton channel="telegram" size="md" className="w-full" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
