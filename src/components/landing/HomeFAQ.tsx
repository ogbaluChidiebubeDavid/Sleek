"use client";

import { useState } from "react";
import { ChannelButton } from "@/components/landing/ChannelButtons";
import { cn } from "@/lib/utils";

const FAQ_ITEMS = [
  {
    question: "How do I use Sleek on WhatsApp?",
    answer:
      "Tap Chat on WhatsApp and say hi. Tell Sleek what you want, by text or photo, in English or Pidgin. You will see product cards and can pay securely without leaving the chat.",
  },
  {
    question: "How does payment protection work?",
    answer:
      "When you pay, your money is held by Sleek, not sent to the seller. The seller is paid only after you confirm the item arrived in good condition.",
  },
  {
    question: "How are shipping and delivery handled?",
    answer:
      "Verified vendors ship your order directly to you. Text “Where is my order?” to Sleek on WhatsApp for courier details and live delivery updates.",
  },
  {
    question: "What does Sleek cost?",
    answer:
      "Sleek is free for buyers. Vendors list for free and pay a 1.5% fee only when a sale is confirmed.",
  },
  {
    question: "Which payment methods can I use?",
    answer:
      "Bank transfer, debit and credit cards (Visa, Mastercard and Verve) and USSD. Payments are processed by Paystack.",
  },
  {
    question: "Why do vendors need KYC verification?",
    answer:
      "To keep fake sellers out. Every vendor completes a facial match and a national ID check before they can list on Sleek.",
  },
  {
    question: "Can I use Sleek on Telegram?",
    answer:
      "Yes. Tap Chat on Telegram to shop with the same AI shopper and the same payment protection.",
  },
  {
    question: "How do I become a vendor?",
    answer:
      "Tap Sell on Sleek, create your vendor account and complete KYC verification. Once you are approved, you can list products for free.",
  },
  {
    question: "What if there is a problem with my order?",
    answer:
      "Message our support team on WhatsApp with your order number. We will review the issue with you and the vendor.",
  },
] as const;

export function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[var(--color-surface-subtle,#f4f7f3)] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-10 lg:gap-16 xl:gap-[80px] items-start">
        {/* Left Copy */}
        <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28">
          <h2 className="font-display font-semibold text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.015em] text-[var(--color-text-primary,#0f2a1d)]">
            Frequently asked questions
          </h2>
          <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[360px]">
            Still unsure about something? Chat with our team and we will help.
          </p>
          <ChannelButton
            channel="whatsapp"
            size="lg"
            message="Hi Sleek, I have a question."
            className="w-full sm:w-auto"
          />
        </div>

        {/* Right Accordion */}
        <div className="w-full divide-y divide-[var(--color-border-default,#d5e0d6)] border-b border-[var(--color-border-default,#d5e0d6)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group min-h-[44px]"
                >
                  <span className="font-display font-semibold text-[18px] leading-[24px] sm:text-[20px] sm:leading-[26px] text-[var(--color-text-primary,#0f2a1d)] group-hover:text-[var(--color-text-brand,#0b6b45)] transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "inline-flex size-9 shrink-0 items-center justify-center rounded-[18px] transition-colors",
                      isOpen
                        ? "bg-[var(--color-brand-primary,#0b6b45)]"
                        : "bg-[var(--color-brand-tint,#ddf1e6)] group-hover:bg-[#cde8d9]"
                    )}
                    aria-hidden="true"
                  >
                    <img
                      src={isOpen ? "/figma/icon-minus.svg" : "/figma/icon-plus.svg"}
                      alt=""
                      width={18}
                      height={18}
                    />
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 pr-12 text-[15px] sm:text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
