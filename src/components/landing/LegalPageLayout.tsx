import Link from "next/link";
import { SiteNavbar } from "@/components/landing/SiteNavbar";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { FinalCTA } from "@/components/landing/FinalCTA";

type LegalSection = {
  heading: string;
  paragraphs: string[];
};

type LegalPageLayoutProps = {
  eyebrow: string;
  title: string;
  summary: string;
  updatedAt: string;
  sections: LegalSection[];
};

export function LegalPageLayout({
  eyebrow,
  title,
  summary,
  updatedAt,
  sections,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-default,#ffffff)] text-[var(--color-text-primary,#0f2a1d)]">
      <SiteNavbar />

      <main className="flex-1 overflow-x-hidden">
        <section className="w-full bg-[var(--color-surface-subtle,#f4f7f3)] border-b border-[var(--color-border-default,#d5e0d6)]">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-16 xl:px-[120px]">
            <Link
              href="/"
              className="inline-flex items-center text-[14px] font-medium text-[var(--color-text-brand,#0b6b45)] hover:underline mb-6"
            >
              ← Back to Home
            </Link>
            <p className="text-[13px] font-medium uppercase tracking-wider text-[var(--color-text-brand,#0b6b45)] mb-3">
              {eyebrow}
            </p>
            <h1 className="font-display font-bold text-[34px] leading-[40px] sm:text-[48px] sm:leading-[54px] tracking-[-0.02em] text-[var(--color-text-primary,#0f2a1d)] max-w-[780px] mb-4">
              {title}
            </h1>
            <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-secondary,#56705f)] max-w-[720px]">
              {summary}
            </p>
            <p className="mt-4 text-[14px] text-[var(--color-text-secondary,#56705f)]">
              Last updated: {updatedAt} · Sleek AI (The Sleek Hub by Ebube Business Ventures, Reg. No. 9689022)
            </p>
          </div>
        </section>

        <section className="w-full bg-[var(--color-surface-default,#ffffff)]">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-16 xl:px-[120px]">
            <div className="max-w-[780px] space-y-10">
              {sections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h2 className="font-display font-semibold text-[22px] sm:text-[26px] leading-[32px] text-[var(--color-text-primary,#0f2a1d)]">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-[16px] leading-[26px] text-[var(--color-text-secondary,#56705f)]">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="rounded-[24px] bg-[var(--color-surface-brand-soft,#eef8f2)] p-6 sm:p-8 space-y-2 text-[15px] leading-[24px] text-[var(--color-text-secondary,#56705f)]">
                <p className="font-display font-semibold text-[18px] text-[var(--color-text-primary,#0f2a1d)]">
                  Questions or official requests
                </p>
                <p>
                  Sleek AI is operated by{" "}
                  <strong className="font-medium text-[var(--color-text-primary,#0f2a1d)]">
                    The Sleek Hub by Ebube Business Ventures
                  </strong>{" "}
                  (Registration No. 9689022).
                </p>
                <p>
                  Address: No 7 Ejeka Street, Behind Old Tire Market, Nkpor, Anambra State · Email:{" "}
                  <a
                    href="mailto:chidiebubeogbalu@sleekai.xyz"
                    className="font-medium text-[var(--color-text-brand,#0b6b45)] hover:underline"
                  >
                    chidiebubeogbalu@sleekai.xyz
                  </a>{" "}
                  · Phone:{" "}
                  <a
                    href="tel:+2348146272564"
                    className="font-medium text-[var(--color-text-brand,#0b6b45)] hover:underline"
                  >
                    +234 814 627 2564
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>

      <SiteFooter />
    </div>
  );
}
