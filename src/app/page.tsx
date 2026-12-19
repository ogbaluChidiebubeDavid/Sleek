import Image from "next/image";
import Link from "next/link";
import { SiteNavbar } from "@/components/landing/SiteNavbar";
import { ChannelButton } from "@/components/landing/ChannelButtons";
import { CheckItem } from "@/components/landing/CheckItem";
import { HomeFAQ } from "@/components/landing/HomeFAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { SiteFooter } from "@/components/landing/SiteFooter";

const STEPS = [
  {
    number: "1",
    title: "Tell Sleek what you want",
    description:
      "Type or send a photo, in English or Pidgin. Sleek searches live stock from verified vendors and shows you matching items.",
  },
  {
    number: "2",
    title: "Pay into a safe hold",
    description:
      "Pay with bank transfer, card or USSD. Your money is held by Sleek, not sent straight to the seller.",
  },
  {
    number: "3",
    title: "Confirm delivery, then the seller is paid",
    description:
      "The vendor ships to your door. Check your items and confirm receipt. Only then does the seller get paid.",
  },
] as const;

const PAYMENT_METHODS = [
  {
    icon: "/figma/icon-bank.svg",
    title: "Bank transfer",
    description:
      "Pay from your banking app. Confirmed in about 10 seconds. Works with GTBank, Access, Zenith, Kuda and other banks.",
    tag: "Most popular",
  },
  {
    icon: "/figma/icon-card.svg",
    title: "Debit and credit cards",
    description: "Pay with Visa, Mastercard or Verve, protected by 3D Secure.",
  },
  {
    icon: "/figma/icon-phone.svg",
    title: "USSD",
    description: "No internet needed. Dial your bank’s USSD code, such as *737# or *901#.",
  },
  {
    icon: "/figma/icon-lock.svg",
    title: "Paystack checkout",
    description: "Payments run through Paystack, a CBN-certified payment processor.",
  },
] as const;

const PROTECTION_FEATURES = [
  {
    icon: "/figma/icon-id.svg",
    title: "KYC-verified vendors",
    description:
      "Every vendor completes a facial match and a national ID check before they can list on Sleek.",
  },
  {
    icon: "/figma/icon-shield.svg",
    title: "Safe payment hold",
    description:
      "Your payment is held until you confirm the item arrived in good condition.",
  },
  {
    icon: "/figma/icon-truck.svg",
    title: "Vendor-managed shipping",
    description:
      "Verified vendors ship straight to you, with tracking updates in the chat.",
  },
] as const;

const TIMELINE_STEPS = [
  {
    status: "done",
    title: "You pay ₦65,000",
    subtitle: "Bank transfer, card or USSD",
  },
  {
    status: "done",
    title: "Held safely by Sleek",
    subtitle: "The seller cannot touch it yet",
  },
  {
    status: "active",
    title: "Item delivered to you",
    subtitle: "Inspect your items",
  },
  {
    status: "pending",
    title: "Seller is paid",
    subtitle: "Only after you confirm receipt",
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-default,#ffffff)] text-[var(--color-text-primary,#0f2a1d)]">
      <SiteNavbar active="home" />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section */}
        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 pt-10 pb-16 sm:px-8 sm:pt-12 sm:pb-20 lg:px-16 xl:px-[120px] xl:pt-[64px] xl:pb-[96px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_528px] gap-10 lg:gap-12 xl:gap-[64px] items-center">
            {/* Hero Copy */}
            <div className="flex flex-col items-start gap-6 sm:gap-7">
              <h1 className="font-display font-bold text-[38px] leading-[43px] sm:text-[52px] sm:leading-[56px] xl:text-[64px] xl:leading-[68px] tracking-[-0.02em] text-[var(--color-text-primary,#0f2a1d)] max-w-[620px]">
                Shop on WhatsApp. Your money is held until it arrives.
              </h1>

              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[560px]">
                Sleek is an AI shopper for streetwear, activewear and footwear from KYC-verified Nigerian vendors. Tell it what you want, pay into a safe hold, and track delivery, all in your chat.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <ChannelButton channel="whatsapp" size="lg" className="w-full sm:w-auto" />
                <ChannelButton channel="telegram" size="lg" className="w-full sm:w-auto" />
              </div>

              <p className="text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)] max-w-[520px]">
                Free for buyers. Works in the WhatsApp and Telegram apps you already use.
              </p>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1">
                <CheckItem text="KYC-verified vendors" />
                <CheckItem text="Payment held until delivery" />
                <CheckItem text="1.5% fee, paid by sellers" />
              </div>
            </div>

            {/* Hero Visual */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px] lg:max-w-[528px] aspect-[3/4] overflow-hidden rounded-[24px] bg-[var(--color-surface-subtle,#f4f7f3)]">
                <Image
                  src="/figma/hero-image.png"
                  alt="Customer browsing streetwear and footwear on WhatsApp with Sleek AI"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 528px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] flex flex-col gap-12 xl:gap-[56px]">
            <div className="flex flex-col items-start gap-4 max-w-[760px]">
              <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)]">
                Buy in three steps, all inside the chat
              </h2>
              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[640px]">
                No app to learn and no seller to chase. You message Sleek, Sleek handles the rest.
              </p>
            </div>

            {/* 3 Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-[28px] bg-[var(--color-surface-subtle,#f4f7f3)] p-7 sm:p-8 flex flex-col items-start gap-4"
                >
                  <div className="flex size-11 items-center justify-center rounded-[22px] bg-[var(--color-brand-primary,#0b6b45)] font-display font-semibold text-[20px] leading-[26px] text-white">
                    {step.number}
                  </div>
                  <h3 className="font-display font-semibold text-[22px] leading-[28px] sm:text-[24px] sm:leading-[30px] tracking-[-0.005em] text-[var(--color-text-primary,#0f2a1d)]">
                    {step.title}
                  </h3>
                  <p className="text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Track Order Callout */}
            <div className="rounded-[28px] sm:rounded-[32px] bg-[var(--color-surface-brand-soft,#eef8f2)] p-6 sm:p-10 xl:p-[48px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_460px] gap-8 lg:gap-12 xl:gap-[64px] items-center">
              <div className="flex flex-col items-start gap-4">
                <h3 className="font-display font-semibold text-[30px] leading-[36px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)] max-w-[520px]">
                  Where is my order? Just ask.
                </h3>
                <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[500px]">
                  Text “Where is my order?” to Sleek on WhatsApp and get your courier, rider contact and estimated arrival time in seconds.
                </p>
                <div className="pt-1 w-full sm:w-auto">
                  <ChannelButton
                    channel="whatsapp"
                    size="lg"
                    message="Where is my order?"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>

              {/* Order Status Card */}
              <div className="rounded-[24px] bg-[var(--color-surface-default,#ffffff)] p-6 sm:p-[28px] flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-brand-tint,#ddf1e6)]">
                      <img src="/figma/icon-box.svg" alt="" width={22} height={22} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-[18px] sm:text-[20px] leading-[26px] text-[var(--color-text-primary,#0f2a1d)] truncate">
                        Order #SLK-2084
                      </p>
                      <p className="text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)] truncate">
                        Essentials Hoodie (Black, L)
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-[12px] bg-[var(--color-brand-tint,#ddf1e6)] px-3 py-1.5 text-[13px] font-medium leading-[18px] text-[var(--color-text-brand,#0b6b45)] whitespace-nowrap">
                    Out for delivery
                  </span>
                </div>

                <div className="divide-y divide-[var(--color-border-default,#d5e0d6)] border-t border-[var(--color-border-default,#d5e0d6)]">
                  <div className="flex items-center justify-between gap-4 py-3 text-[14px] sm:text-[16px]">
                    <span className="text-[var(--color-text-secondary,#56705f)]">Courier</span>
                    <span className="font-medium text-[var(--color-text-primary,#0f2a1d)] text-right">
                      GIG Logistics (#GIG-8942)
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 text-[14px] sm:text-[16px]">
                    <span className="text-[var(--color-text-secondary,#56705f)]">Rider</span>
                    <span className="font-medium text-[var(--color-text-primary,#0f2a1d)] text-right">
                      Emeka
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-3 text-[14px] sm:text-[16px]">
                    <span className="text-[var(--color-text-secondary,#56705f)]">
                      Estimated arrival
                    </span>
                    <span className="font-medium text-[var(--color-text-primary,#0f2a1d)] text-right">
                      Today before 4:00 PM
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Protection Section */}
        <section
          id="protection"
          className="w-full bg-[var(--color-surface-inverse,#0a3b29)] scroll-mt-20"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_440px] xl:grid-cols-[minmax(0,1fr)_500px] gap-12 lg:gap-12 xl:gap-[80px] items-center">
            {/* Left Copy */}
            <div className="flex flex-col items-start gap-8 sm:gap-10">
              <div className="flex flex-col items-start gap-4 max-w-[560px]">
                <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-inverse,#ffffff)]">
                  No “pay before delivery” scams. No fake alerts.
                </h2>
                <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-inverse-muted,#b7d3c4)] max-w-[540px]">
                  Sleek takes the risk out of buying from strangers online. Vendors are identity-checked before they can sell, and your payment is held until you confirm delivery.
                </p>
              </div>

              <div className="flex flex-col gap-7 w-full">
                {PROTECTION_FEATURES.map((item) => (
                  <div key={item.title} className="flex items-start gap-[18px]">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[var(--color-brand-primary,#0b6b45)]">
                      <img src={item.icon} alt="" width={24} height={24} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display font-semibold text-[20px] leading-[26px] text-[var(--color-text-inverse,#ffffff)]">
                        {item.title}
                      </h3>
                      <p className="text-[16px] leading-[26px] text-[var(--color-text-inverse-muted,#b7d3c4)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <ChannelButton channel="whatsapp" size="lg" className="w-full sm:w-auto" />
                <ChannelButton channel="telegram" size="lg" className="w-full sm:w-auto" />
              </div>
            </div>

            {/* Right Verified Trade Card */}
            <div className="rounded-[28px] sm:rounded-[32px] bg-[var(--color-surface-default,#ffffff)] p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display font-semibold text-[18px] sm:text-[20px] leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
                  Sleek verified trade #9042
                </h3>
                <span className="shrink-0 rounded-[12px] bg-[var(--color-brand-tint,#ddf1e6)] px-3 py-1.5 text-[13px] font-medium leading-[18px] text-[var(--color-text-brand,#0b6b45)]">
                  Safe hold
                </span>
              </div>

              <div className="rounded-[18px] bg-[var(--color-surface-subtle,#f4f7f3)] p-4 text-[15px] sm:text-[16px] leading-[25px] sm:leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
                Matched! Tunde (KYC verified) in Ikeja has the Fear of God Essentials Hoodie (Black, L) ready to ship at ₦65,000. Your payment is held until you confirm delivery.
              </div>

              {/* Timeline */}
              <div className="flex flex-col">
                {TIMELINE_STEPS.map((step, index) => {
                  const isLast = index === TIMELINE_STEPS.length - 1;
                  return (
                    <div key={step.title} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        {step.status === "done" && (
                          <span className="flex size-6 items-center justify-center rounded-full bg-[var(--color-brand-primary,#0b6b45)]">
                            <img src="/figma/icon-check-sm.svg" alt="" width={14} height={14} />
                          </span>
                        )}
                        {step.status === "active" && (
                          <span className="size-6 rounded-full bg-[var(--color-highlight-amber,#ffc93c)]" />
                        )}
                        {step.status === "pending" && (
                          <span className="size-6 rounded-full bg-white border-2 border-[var(--color-border-default,#d5e0d6)]" />
                        )}
                        {!isLast && (
                          <span
                            className={`w-[2px] h-[30px] ${step.status === "done"
                                ? "bg-[var(--color-brand-primary,#0b6b45)]"
                                : "bg-[var(--color-border-default,#d5e0d6)]"
                              }`}
                          />
                        )}
                      </div>
                      <div className={isLast ? "pb-0" : "pb-3.5"}>
                        <p
                          className={`text-[16px] font-medium leading-[24px] ${step.status === "pending"
                              ? "text-[var(--color-text-secondary,#56705f)]"
                              : "text-[var(--color-text-primary,#0f2a1d)]"
                            }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)]">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)]">
                Sellers pay a 1.5% fee only when a sale is confirmed.
              </p>
            </div>
          </div>
        </section>

        {/* Payments Section */}
        <section className="w-full bg-[var(--color-surface-subtle,#f4f7f3)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] flex flex-col gap-10 sm:gap-12">
            <div className="flex flex-col items-start gap-4 max-w-[760px]">
              <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)]">
                Pay the way you already pay
              </h2>
              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[680px]">
                Check out inside the chat with a Naira bank transfer, your card or a USSD code. Payments are processed by Paystack.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PAYMENT_METHODS.map((method) => (
                <div
                  key={method.title}
                  className="rounded-[24px] border border-[var(--color-border-default,#d5e0d6)] bg-[var(--color-surface-default,#ffffff)] p-7 flex flex-col gap-3.5"
                >
                  <div className="flex items-center justify-between gap-2 pb-4 sm:pb-6">
                    <div className="flex size-12 items-center justify-center rounded-[14px] bg-[var(--color-brand-tint,#ddf1e6)]">
                      <img src={method.icon} alt="" width={24} height={24} />
                    </div>
                    {"tag" in method && method.tag && (
                      <span className="rounded-full bg-[var(--color-highlight-amber-soft,#fff1cc)] px-2.5 py-1 text-[13px] font-medium leading-[18px] text-[var(--color-text-primary,#0f2a1d)]">
                        {method.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-semibold text-[20px] leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
                    {method.title}
                  </h3>
                  <p className="text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vendors Section */}
        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px] gap-10 lg:gap-12 xl:gap-[80px] items-center">
            {/* Left Copy */}
            <div className="flex flex-col items-start gap-7">
              <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)] max-w-[560px]">
                Sell on Sleek. Listing is free.
              </h2>

              <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[540px]">
                Reach buyers who are ready to pay, without chasing anyone for money. You only pay a 1.5% fee when a sale is confirmed.
              </p>

              <div className="flex flex-col items-start gap-3">
                <CheckItem text="Verify once with a facial match and your national ID" />
                <CheckItem text="List your items for free" />
                <CheckItem text="Get paid when the buyer confirms delivery" />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 w-full sm:w-auto pt-1">
                <ChannelButton channel="vendor" size="lg" className="w-full sm:w-auto" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)]">
                    Already selling on Sleek?
                  </span>
                  <Link
                    href="/vendor/dashboard"
                    className="text-[16px] font-medium leading-[24px] text-[var(--color-text-brand,#0b6b45)] hover:underline"
                  >
                    Open the Vendor Portal
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Pricing Card */}
            <div className="rounded-[28px] sm:rounded-[32px] bg-[var(--color-surface-brand-soft,#eef8f2)] p-7 sm:p-10 flex flex-col gap-2">
              <h3 className="font-display font-semibold text-[22px] sm:text-[24px] leading-[30px] tracking-[-0.005em] text-[var(--color-text-primary,#0f2a1d)] pb-2">
                Simple, transparent pricing
              </h3>

              <div className="divide-y divide-[var(--color-border-default,#d5e0d6)] border-t border-[var(--color-border-default,#d5e0d6)]">
                <div className="flex items-center justify-between gap-4 py-5">
                  <span className="text-[17px] sm:text-[20px] leading-[30px] text-[var(--color-text-secondary,#56705f)]">
                    Product listing
                  </span>
                  <span className="font-display font-semibold text-[20px] sm:text-[24px] leading-[30px] text-[var(--color-text-brand,#0b6b45)]">
                    Free
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-5">
                  <span className="text-[17px] sm:text-[20px] leading-[30px] text-[var(--color-text-secondary,#56705f)]">
                    Buyer protection
                  </span>
                  <span className="font-display font-semibold text-[20px] sm:text-[24px] leading-[30px] text-[var(--color-text-brand,#0b6b45)]">
                    Included
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 py-5">
                  <span className="text-[17px] sm:text-[20px] leading-[30px] text-[var(--color-text-secondary,#56705f)]">
                    Sleek success fee
                  </span>
                  <span className="font-display font-semibold text-[20px] sm:text-[24px] leading-[30px] text-[var(--color-text-brand,#0b6b45)]">
                    1.5% per sale
                  </span>
                </div>
              </div>

              <p className="pt-2 text-[14px] leading-[22px] text-[var(--color-text-secondary,#56705f)]">
                No hidden charges. The fee is taken only when your customer completes an order.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <HomeFAQ />

        {/* Final CTA */}
        <FinalCTA />
      </main>

      <SiteFooter />
    </div>
  );
}
