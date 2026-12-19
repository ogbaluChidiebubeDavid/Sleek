import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/landing/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — Sleek AI",
  description:
    "How Sleek AI (The Sleek Hub by Ebube Business Ventures, Reg. No. 9689022) collects, uses, and protects your data across WhatsApp and Telegram.",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      summary="How Sleek AI collects, processes, and protects your personal and order information."
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. Information we collect",
          paragraphs: [
            "When you shop or sell with Sleek AI on WhatsApp or Telegram, we collect the information required to match you with verified vendors and fulfill your order: your phone number or messaging handle, delivery recipient details, order items, and conversation prompts.",
            "For vendors onboarding onto Sleek AI, we collect business profile details, bank settlement account information, and government identity / facial biometric verification results through our KYC verification partner.",
          ],
        },
        {
          heading: "2. Payment processing via Paystack",
          paragraphs: [
            "All Naira card, bank transfer, and USSD payment data is processed securely by Paystack, a CBN-certified payment processor.",
            "Sleek AI does not collect, process, or store your debit/credit card numbers, CVV codes, or banking PINs on our servers.",
          ],
        },
        {
          heading: "3. How we use your data",
          paragraphs: [
            "We use your contact and order details strictly to operate conversational shopping, hold payments safely until delivery confirmation, provide courier tracking updates, prevent fraud, and comply with Nigerian regulatory obligations.",
            "We never sell your personal information to third-party advertisers.",
          ],
        },
        {
          heading: "4. Your rights & data requests",
          paragraphs: [
            "You may request access to, correction of, or deletion of your personal data at any time by messaging us on WhatsApp (+234 814 627 2564), emailing chidiebubeogbalu@sleekai.xyz, or writing to No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State.",
          ],
        },
      ]}
    />
  );
}
