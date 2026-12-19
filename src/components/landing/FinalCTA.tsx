import { ChannelButton } from "@/components/landing/ChannelButtons";

export function FinalCTA() {
  return (
    <section className="w-full bg-[var(--color-surface-inverse,#0a3b29)]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-16 xl:px-[120px] xl:py-[96px] flex flex-col items-center text-center gap-6 sm:gap-8">
        <h2 className="font-display font-bold text-[38px] leading-[44px] sm:text-[52px] sm:leading-[58px] lg:text-[64px] lg:leading-[68px] tracking-[-0.02em] text-[var(--color-text-inverse,#ffffff)] max-w-[900px]">
          Ready to shop? Start a chat.
        </h2>
        <p className="text-[17px] leading-[26px] sm:text-[20px] sm:leading-[30px] text-[var(--color-text-inverse-muted,#b7d3c4)] max-w-[620px]">
          Say hi to Sleek and find your next fit. Your payment is protected from the first message.
        </p>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto">
          <ChannelButton channel="whatsapp" size="lg" className="w-full sm:w-auto" />
          <ChannelButton channel="telegram" size="lg" className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
