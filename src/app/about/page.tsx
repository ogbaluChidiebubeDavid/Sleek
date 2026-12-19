import type { Metadata } from "next";
import { SiteNavbar } from "@/components/landing/SiteNavbar";
import { ChannelButton } from "@/components/landing/ChannelButtons";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { SiteFooter } from "@/components/landing/SiteFooter";

export const metadata: Metadata = {
  title: "About Us — Sleek AI",
  description:
    "Conversational commerce, made safe for Nigeria. Operated by The Sleek Hub by Ebube Business Ventures (RC 9689022).",
};

const AT_A_GLANCE = [
  { label: "Operated by", value: "The Sleek Hub by Ebube Business Ventures" },
  { label: "What we sell", value: "Streetwear, activewear, everyday fits and footwear" },
  { label: "Where", value: "WhatsApp and Telegram" },
  { label: "Payments", value: "Bank transfer, cards and USSD through Paystack" },
] as const;

const WHAT_WE_DO = [
  {
    icon: "/figma/icon-bubble.svg",
    title: "An AI shopper in your chat",
    description:
      "Describe what you want in English or Pidgin, or send a photo. Sleek searches live stock and shows you matching items.",
  },
  {
    icon: "/figma/icon-id-about.svg",
    title: "Verified vendors only",
    description:
      "Vendors are identity-checked with a facial match and a national ID before they can list.",
  },
  {
    icon: "/figma/icon-shield-about.svg",
    title: "Payment held until delivery",
    description:
      "Your payment stays on hold until you confirm the order arrived. Then the seller is paid.",
  },
] as const;

const BUSINESS_DETAILS = [
  { label: "Legal business name", value: "The Sleek Hub by Ebube Business Ventures" },
  { label: "Brand name", value: "Sleek AI" },
  { label: "Website", value: "www.sleekai.xyz", href: "https://www.sleekai.xyz" },
  {
    label: "Registered address",
    value: "No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State",
  },
  { label: "Business registration number", value: "9689022" },
  { label: "Phone and WhatsApp", value: "+234 814 627 2564", href: "tel:+2348146272564" },
  {
    label: "Business email",
    value: "chidiebubeogbalu@sleekai.xyz",
    href: "mailto:chidiebubeogbalu@sleekai.xyz",
  },
  { label: "Support hours", value: "Open 24/7 on WhatsApp and Telegram" },
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-default,#ffffff)] text-[var(--color-text-primary,#0f2a1d)]">
      <SiteNavbar active="about" />

      <main className="flex-1 overflow-x-hidden">
        {/* About Header */}
        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-16 xl:px-[120px] xl:pt-[80px] xl:pb-[96px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px] gap-10 lg:gap-12 xl:gap-[80px] items-center">
            {/* Copy */}
            <div className="flex flex-col items-start gap-6 sm:gap-7">
              <h1 className="font-display font-bold text-[38px] leading-[43px] sm:text-[52px] sm:leading-[56px] xl:text-[64px] xl:leading-[68px] tracking-[-0.02em] text-[var(--color-text-primary,#0f2a1d)] max-w-[640px]">
                Conversational commerce, made safe for Nigeria.
              </h1>
              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[580px]">
                Sleek is an AI shopper on WhatsApp and Telegram. We connect buyers with KYC-verified vendors and hold every payment until the order arrives.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <ChannelButton channel="whatsapp" size="lg" className="w-full sm:w-auto" />
                <ChannelButton channel="telegram" size="lg" className="w-full sm:w-auto" />
              </div>
            </div>

            {/* At a glance card */}
            <div className="rounded-[28px] sm:rounded-[32px] bg-[var(--color-surface-brand-soft,#eef8f2)] p-7 sm:p-10 flex flex-col gap-1">
              <h2 className="font-display font-semibold text-[22px] sm:text-[24px] leading-[30px] tracking-[-0.005em] text-[var(--color-text-primary,#0f2a1d)] pb-3">
                Sleek at a glance
              </h2>
              <div className="divide-y divide-[var(--color-border-default,#d5e0d6)] border-t border-[var(--color-border-default,#d5e0d6)]">
                {AT_A_GLANCE.map((row) => (
                  <div key={row.label} className="pt-4 pb-3 flex flex-col gap-0.5">
                    <span className="text-[13px] font-medium leading-[18px] text-[var(--color-text-secondary,#56705f)]">
                      {row.label}
                    </span>
                    <span className="text-[16px] leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Sleek exists */}
        <section className="w-full bg-[var(--color-surface-subtle,#f4f7f3)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] grid grid-cols-1 lg:grid-cols-[460px_minmax(0,1fr)] gap-8 lg:gap-16 xl:gap-[80px] items-start">
            <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)]">
              Buying fashion online should not depend on trust alone
            </h2>
            <div className="flex flex-col gap-5 text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)]">
              <p>
                Most fashion shopping in Nigeria already happens in chat. It also comes with the same risks: paying before delivery, fake transfer alerts and sellers who disappear.
              </p>
              <p>
                Sleek moves that conversation into a protected space. You describe what you want, our AI finds it from verified vendors, and your payment is held until you confirm that the order arrived in good condition.
              </p>
              <p>
                Vendors benefit too. They get buyers who are ready to pay, free listings, and a 1.5% fee only when a sale is confirmed.
              </p>
            </div>
          </div>
        </section>

        {/* What Sleek does */}
        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] flex flex-col gap-10 sm:gap-12">
            <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)] max-w-[760px]">
              What Sleek does
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHAT_WE_DO.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[28px] bg-[var(--color-surface-subtle,#f4f7f3)] p-7 sm:p-8 flex flex-col items-start gap-4"
                >
                  <div className="flex size-[52px] items-center justify-center rounded-[16px] bg-[var(--color-brand-primary,#0b6b45)]">
                    <img src={card.icon} alt="" width={26} height={26} />
                  </div>
                  <h3 className="font-display font-semibold text-[22px] leading-[28px] sm:text-[24px] sm:leading-[30px] tracking-[-0.005em] text-[var(--color-text-primary,#0f2a1d)]">
                    {card.title}
                  </h3>
                  <p className="text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Business information */}
        <section className="w-full bg-[var(--color-surface-subtle,#f4f7f3)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] xl:grid-cols-[420px_minmax(0,1fr)] gap-10 lg:gap-16 xl:gap-[80px] items-start">
            <div className="flex flex-col items-start gap-5">
              <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)]">
                Business information
              </h2>
              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[400px]">
                Who we are and how to reach us. These details match our registration and our Meta business account.
              </p>
              <ChannelButton channel="whatsapp" size="lg" className="w-full sm:w-auto" />
            </div>

            <div className="rounded-[28px] border border-[var(--color-border-default,#d5e0d6)] bg-[var(--color-surface-default,#ffffff)] px-6 py-3 sm:px-10 sm:py-4">
              <dl className="divide-y divide-[var(--color-border-default,#d5e0d6)]">
                {BUSINESS_DETAILS.map((row) => (
                  <div
                    key={row.label}
                    className="py-5 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-6 text-[16px]"
                  >
                    <dt className="sm:w-[240px] shrink-0 leading-[26px] text-[var(--color-text-secondary,#56705f)]">
                      {row.label}
                    </dt>
                    <dd className="flex-1 font-medium leading-[24px] text-[var(--color-text-primary,#0f2a1d)] break-words">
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
