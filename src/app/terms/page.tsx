import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/landing/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Service — Sleek AI",
  description:
    "Terms of Service governing conversational commerce, safe payment holds, and vendor sales on Sleek AI.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms of Service"
      summary="The rules and protections that govern buyers and KYC-verified vendors using Sleek AI."
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. Who operates Sleek AI",
          paragraphs: [
            "Sleek AI (www.sleekai.xyz) is operated by The Sleek Hub by Ebube Business Ventures, registered in Nigeria under Business Registration Number 9689022, with its registered office at No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State.",
          ],
        },
        {
          heading: "2. Marketplace & safe payment hold",
          paragraphs: [
            "Sleek AI connects buyers with KYC-verified vendors on WhatsApp and Telegram. When a buyer pays for an order through Paystack, Sleek AI places the funds in a protected payment hold rather than releasing them immediately to the vendor.",
            "Funds are released to the vendor only after the buyer confirms receipt of the item in good condition, or following review under our Dispute Resolution process.",
          ],
        },
        {
          heading: "3. Vendor verification & fees",
          paragraphs: [
            "Every vendor must complete facial biometric matching and national identity verification before listing products on Sleek AI. Listing products is free for vendors; Sleek AI charges a 1.5% success fee only when a sale is confirmed completed.",
            "Vendors are responsible for accurate item descriptions, authentic inventory, and timely dispatch with valid courier tracking.",
          ],
        },
        {
          heading: "4. Prohibited conduct",
          paragraphs: [
            "Users and vendors may not list counterfeit or illegal goods, submit fraudulent payment alerts, manipulate KYC checks, or attempt to bypass payment protection outside authorized Sleek AI checkout links.",
          ],
        },
      ]}
    />
  );
}
