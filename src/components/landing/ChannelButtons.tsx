import Link from "next/link";
import { cn, getTelegramBotLink, getWhatsAppLink } from "@/lib/utils";

type ChannelButtonProps = {
  channel: "whatsapp" | "telegram" | "vendor";
  size?: "md" | "lg";
  label?: string;
  message?: string;
  href?: string;
  className?: string;
  onClick?: () => void;
};

const CHANNEL_CONFIG = {
  whatsapp: {
    defaultLabel: "Chat on WhatsApp",
    iconSrc: "/figma/icon-whatsapp.svg",
    styles:
      "bg-[var(--color-action-whatsapp-bg,#25d366)] text-[var(--color-action-whatsapp-text,#0f2a1d)] hover:bg-[#20bd5a] focus-visible:ring-[#0b6b45]",
  },
  telegram: {
    defaultLabel: "Chat on Telegram",
    iconSrc: "/figma/icon-telegram.svg",
    styles:
      "bg-[var(--color-action-telegram-bg,#167bb0)] text-[var(--color-text-inverse,#ffffff)] hover:bg-[#136a98] focus-visible:ring-[#167bb0]",
  },
  vendor: {
    defaultLabel: "Sell on Sleek",
    iconSrc: "/figma/icon-store.svg",
    styles:
      "bg-[var(--color-action-vendor-bg,#0f2a1d)] text-[var(--color-text-inverse,#ffffff)] hover:bg-[#183f2c] focus-visible:ring-[#0f2a1d]",
  },
} as const;

export function ChannelButton({
  channel,
  size = "lg",
  label,
  message,
  href,
  className,
  onClick,
}: ChannelButtonProps) {
  const cfg = CHANNEL_CONFIG[channel];
  const text = label || cfg.defaultLabel;
  const sizeClasses =
    size === "md"
      ? "h-12 px-[22px] text-[16px] lg:text-[17px]"
      : "h-14 px-[26px] text-[16px] lg:text-[17px]";

  const baseClasses = cn(
    "inline-flex items-center justify-center gap-[10px] rounded-[24px] font-semibold leading-[24px] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]",
    sizeClasses,
    cfg.styles,
    className
  );

  const icon = (
    <img
      src={cfg.iconSrc}
      alt=""
      width={22}
      height={22}
      className="shrink-0"
      aria-hidden="true"
    />
  );

  if (channel === "vendor") {
    return (
      <Link href={href || "/vendor/signup"} className={baseClasses} onClick={onClick}>
        {icon}
        <span>{text}</span>
      </Link>
    );
  }

  const targetHref =
    href || (channel === "whatsapp" ? getWhatsAppLink(message) : getTelegramBotLink(message));

  return (
    <a
      href={targetHref}
      target="_blank"
      rel="noopener noreferrer"
      className={baseClasses}
      onClick={onClick}
    >
      {icon}
      <span>{text}</span>
    </a>
  );
}
