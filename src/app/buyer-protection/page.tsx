import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/landing/LegalPageLayout";

export const metadata: Metadata = {
  title: "Buyer Protection Terms — Sleek AI",
  description:
    "How Sleek AI holds your payment until delivery confirmation and protects buyers from pay-before-delivery scams.",
};

export default function BuyerProtectionPage() {
  return (
    <LegalPageLayout
      eyebrow="Protection"
      title="Buyer Protection Terms"
      summary="Your money is held safely by Sleek AI until your order arrives and you confirm it is in good condition."
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. What is covered",
          paragraphs: [
            "Every order paid through an official Sleek AI Paystack checkout link is automatically covered by Buyer Protection at no extra cost to the buyer.",
            "Your payment is held safely by Sleek AI and is never released to the vendor before dispatch and delivery.",
          ],
        },
        {
          heading: "2. Inspection & confirmation",
          paragraphs: [
            "Once the courier delivers your order, inspect the item against the product card and size/color specifications shown in your chat.",
            "When you confirm delivery in your Sleek AI chat, the held payment is released to the vendor’s verified bank account.",
          ],
        },
        {
          heading: "3. Missing, damaged, or wrong items",
          paragraphs: [
            "If an item does not arrive, arrives damaged, or differs materially from the verified listing, do not confirm receipt—open a dispute immediately in chat or email chidiebubeogbalu@sleekai.xyz with your order number and photos.",
          ],
        },
      ]}
    />
  );
}
