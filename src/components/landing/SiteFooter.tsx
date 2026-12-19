import Link from "next/link";
import { SleekLogo } from "@/components/brand/SleekLogo";
import { getTelegramBotLink, getWhatsAppLink } from "@/lib/utils";

export function SiteFooter() {
  const waLink = getWhatsAppLink();
  const trackOrderLink = getWhatsAppLink("Where is my order?");
  const tgLink = getTelegramBotLink();

  return (
    <footer className="w-full bg-[var(--color-surface-default,#ffffff)] border-t border-[var(--color-border-default,#d5e0d6)]">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-10 sm:px-8 lg:px-16 xl:px-[120px] xl:pt-[72px] xl:pb-[40px] flex flex-col gap-12 xl:gap-[56px]">
        {/* Top Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(280px,360px)_repeat(4,minmax(0,1fr))] lg:gap-10">
          {/* Business Details */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-4">
            <Link href="/" aria-label="Sleek AI Home" className="w-fit">
              <SleekLogo />
            </Link>
            <p className="text-[15px] sm:text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)] max-w-[340px]">
              AI-powered conversational commerce on WhatsApp and Telegram, with KYC-verified vendors and safe payment hold.
            </p>
            <div className="space-y-1.5 text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)]">
              <p className="font-medium text-[var(--color-text-primary,#0f2a1d)]">
                Sleek AI · Operated by The Sleek Hub by Ebube Business Ventures (Reg. No. 9689022)
              </p>
              <address className="not-italic">
                No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State
              </address>
              <p>
                <a
                  href="tel:+2348146272564"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  +234 814 627 2564
                </a>
                {" · "}
                <a
                  href="mailto:chidiebubeogbalu@sleekai.xyz"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  chidiebubeogbalu@sleekai.xyz
                </a>
              </p>
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3.5">
            <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
              Company
            </h3>
            <ul className="flex flex-col gap-3 text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
              <li>
                <Link href="/" className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div className="flex flex-col gap-3.5">
            <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
              Shop
            </h3>
            <ul className="flex flex-col gap-3 text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
              <li>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={tgLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Chat on Telegram
                </a>
              </li>
              <li>
                <a
                  href={trackOrderLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Track an order
                </a>
              </li>
            </ul>
          </div>

          {/* Vendors */}
          <div className="flex flex-col gap-3.5">
            <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
              Vendors
            </h3>
            <ul className="flex flex-col gap-3 text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
              <li>
                <Link
                  href="/vendor/dashboard"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Vendor Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/vendor/signup"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Sell on Sleek
                </Link>
              </li>
              <li>
                <Link
                  href="/#protection"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Seller protection
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3.5">
            <h3 className="font-display text-[20px] font-semibold leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
              Legal
            </h3>
            <ul className="flex flex-col gap-3 text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/buyer-protection"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Buyer Protection Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/dispute-resolution"
                  className="hover:text-[var(--color-text-primary,#0f2a1d)] transition-colors"
                >
                  Dispute Resolution
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[var(--color-border-default,#d5e0d6)] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)]">
          <p>© 2026 The Sleek Hub by Ebube Business Ventures. All rights reserved.</p>
          <p>KYC-verified vendors, Paystack payments, safe payment hold</p>
        </div>
      </div>
    </footer>
  );
}
