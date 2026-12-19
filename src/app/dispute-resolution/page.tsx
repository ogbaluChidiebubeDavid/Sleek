import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/landing/LegalPageLayout";

export const metadata: Metadata = {
  title: "Dispute Resolution — Sleek AI",
  description:
    "How Sleek AI resolves delivery, quality, or refund disputes between buyers and KYC-verified vendors.",
};

export default function DisputeResolutionPage() {
  return (
    <LegalPageLayout
      eyebrow="Support"
      title="Dispute Resolution"
      summary="Fair, documented resolution for any delivery or item mismatch issue while funds remain in safe hold."
      updatedAt="December 2026"
      sections={[
        {
          heading: "1. Raising a dispute",
          paragraphs: [
            "If there is a problem with your order, message our support team directly on WhatsApp (+234 814 627 2564) or email chidiebubeogbalu@sleekai.xyz with your order number (for example, #SLK-2084) before confirming delivery.",
          ],
        },
        {
          heading: "2. Payment freeze during review",
          paragraphs: [
            "While a dispute is open, Sleek AI keeps the transaction funds frozen in safe hold. Our team reviews courier waybill records, chat history, and photographic evidence from both buyer and vendor.",
          ],
        },
        {
          heading: "3. Refunds & payouts",
          paragraphs: [
            "If an order was not delivered or materially mismatches the agreed listing, a full refund is issued back to the buyer via Paystack. Verified deliveries in good condition are settled to the vendor.",
          ],
        },
      ]}
    />
  );
}
