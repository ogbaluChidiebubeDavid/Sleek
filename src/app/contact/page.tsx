import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, Building2, FileCheck2 } from "lucide-react";
import { SiteNavbar } from "@/components/landing/SiteNavbar";
import { ChannelButton } from "@/components/landing/ChannelButtons";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { SiteFooter } from "@/components/landing/SiteFooter";

export const metadata: Metadata = {
  title: "Contact Us — Sleek AI",
  description:
    "Reach Sleek AI (operated by The Sleek Hub by Ebube Business Ventures, Reg. No. 9689022) via WhatsApp, Telegram, email, or at our Nkpor, Anambra State office.",
};

const CONTACT_CARDS = [
  {
    icon: MapPin,
    label: "Registered office address",
    value: "No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State",
    note: "Official business address on record",
  },
  {
    icon: Mail,
    label: "Contact email",
    value: "chidiebubeogbalu@sleekai.xyz",
    href: "mailto:chidiebubeogbalu@sleekai.xyz",
    note: "Support, verification & partnership inquiries",
  },
  {
    icon: Phone,
    label: "Phone and WhatsApp",
    value: "+234 814 627 2564",
    href: "tel:+2348146272564",
    note: "Direct support & order assistance",
  },
  {
    icon: Clock,
    label: "Support hours",
    value: "Open 24/7 on WhatsApp and Telegram",
    note: "Fast responses for buyers and vendors",
  },
] as const;

const REGISTRATION_ROWS = [
  { label: "Brand name", value: "Sleek AI" },
  { label: "Legal business name", value: "The Sleek Hub by Ebube Business Ventures" },
  { label: "Business registration number", value: "9689022" },
  {
    label: "Registered address",
    value: "No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State",
  },
  { label: "Email", value: "chidiebubeogbalu@sleekai.xyz", href: "mailto:chidiebubeogbalu@sleekai.xyz" },
  { label: "Phone / WhatsApp", value: "+234 814 627 2564", href: "tel:+2348146272564" },
  { label: "Website", value: "www.sleekai.xyz", href: "https://www.sleekai.xyz" },
] as const;

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-default,#ffffff)] text-[var(--color-text-primary,#0f2a1d)]">
      <SiteNavbar active="contact" />

      <main className="flex-1 overflow-x-hidden">
        {/* Header */}
        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16 lg:px-16 xl:px-[120px] xl:pt-[80px] xl:pb-[64px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px] gap-10 lg:gap-12 xl:gap-[80px] items-center">
            <div className="flex flex-col items-start gap-6">
              <h1 className="font-display font-bold text-[38px] leading-[43px] sm:text-[52px] sm:leading-[56px] xl:text-[64px] xl:leading-[68px] tracking-[-0.02em] text-[var(--color-text-primary,#0f2a1d)] max-w-[640px]">
                Get in touch with Sleek AI.
              </h1>
              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[580px]">
                Need help with an order, vendor verification, or payment hold? Message our team on WhatsApp or Telegram anytime, or email us directly.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <ChannelButton
                  channel="whatsapp"
                  size="lg"
                  message="Hi Sleek AI support, I need help."
                  className="w-full sm:w-auto"
                />
                <ChannelButton channel="telegram" size="lg" className="w-full sm:w-auto" />
              </div>
            </div>

            {/* Direct Email Card */}
            <div className="rounded-[28px] sm:rounded-[32px] bg-[var(--color-surface-brand-soft,#eef8f2)] p-7 sm:p-10 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[var(--color-brand-primary,#0b6b45)] text-white">
                  <Building2 className="size-6" />
                </div>
                <div>
                  <p className="text-[13px] font-medium text-[var(--color-text-secondary,#56705f)]">
                    Registered entity
                  </p>
                  <h2 className="font-display font-semibold text-[20px] leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
                    The Sleek Hub by Ebube Business Ventures
                  </h2>
                </div>
              </div>

              <div className="border-t border-[var(--color-border-default,#d5e0d6)] pt-4 flex flex-col gap-3 text-[16px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--color-text-secondary,#56705f)]">Brand name</span>
                  <span className="font-medium text-[var(--color-text-primary,#0f2a1d)]">
                    Sleek AI
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[var(--color-text-secondary,#56705f)]">
                    Registration no.
                  </span>
                  <span className="font-medium text-[var(--color-text-primary,#0f2a1d)]">
                    9689022
                  </span>
                </div>
              </div>

              <a
                href="mailto:chidiebubeogbalu@sleekai.xyz"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[24px] bg-[var(--color-brand-primary,#0b6b45)] px-4 py-2.5 text-[13.5px] sm:text-[15px] font-semibold text-white hover:bg-[#095939] transition-colors w-full text-center break-all"
              >
                <Mail className="size-4 sm:size-5 shrink-0" />
                <span>chidiebubeogbalu@sleekai.xyz</span>
              </a>
            </div>
          </div>
        </section>

        {/* Contact Details Cards */}
        <section className="w-full bg-[var(--color-surface-subtle,#f4f7f3)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[80px] flex flex-col gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CONTACT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-[24px] border border-[var(--color-border-default,#d5e0d6)] bg-[var(--color-surface-default,#ffffff)] p-7 flex flex-col gap-4"
                  >
                    <div className="flex size-12 items-center justify-center rounded-[14px] bg-[var(--color-brand-tint,#ddf1e6)] text-[var(--color-brand-primary,#0b6b45)]">
                      <Icon className="size-6" />
                    </div>
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span className="text-[13px] font-medium text-[var(--color-text-secondary,#56705f)]">
                        {card.label}
                      </span>
                      {"href" in card && card.href ? (
                        <a
                          href={card.href}
                          className="font-display font-semibold text-[15px] xl:text-[16px] leading-[24px] text-[var(--color-text-brand,#0b6b45)] hover:underline break-all sm:break-words"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="font-display font-semibold text-[17px] leading-[24px] text-[var(--color-text-primary,#0f2a1d)] break-words">
                          {card.value}
                        </p>
                      )}
                      <p className="text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)] pt-1">
                        {card.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Verified Registration Details Table */}
            <div className="rounded-[28px] border border-[var(--color-border-default,#d5e0d6)] bg-[var(--color-surface-default,#ffffff)] p-6 sm:p-10">
              <div className="flex items-center gap-3 pb-4 border-b border-[var(--color-border-default,#d5e0d6)]">
                <FileCheck2 className="size-6 text-[var(--color-brand-primary,#0b6b45)] shrink-0" />
                <h2 className="font-display font-semibold text-[22px] sm:text-[24px] leading-[30px] text-[var(--color-text-primary,#0f2a1d)]">
                  Official business &amp; contact record
                </h2>
              </div>

              <dl className="divide-y divide-[var(--color-border-default,#d5e0d6)]">
                {REGISTRATION_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="py-4 sm:py-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6 text-[16px]"
                  >
                    <dt className="sm:w-[260px] shrink-0 text-[var(--color-text-secondary,#56705f)]">
                      {row.label}
                    </dt>
                    <dd className="flex-1 font-medium text-[var(--color-text-primary,#0f2a1d)] break-words">
                      {"href" in row && row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith("http") ? "_blank" : undefined}
                          rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-[var(--color-text-brand,#0b6b45)] hover:underline"
                        >
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>

      <SiteFooter />
    </div>
  );
}
