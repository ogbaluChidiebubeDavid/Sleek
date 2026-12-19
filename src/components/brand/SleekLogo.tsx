import { cn } from "@/lib/utils";

type SleekLogoProps = {
  className?: string;
  variant?: "full" | "mark";
};

export function SleekLogo({ className, variant = "full" }: SleekLogoProps) {
  if (variant === "mark") {
    return (
      <span
        className={cn(
          "inline-block size-9 sm:size-10 rounded-[12px] bg-[var(--color-brand-primary,#0b6b45)] shrink-0",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-[10px]", className)}>
      <span
        className="inline-block size-9 sm:size-10 rounded-[12px] bg-[var(--color-brand-primary,#0b6b45)] shrink-0"
        aria-hidden="true"
      />
      <span className="font-display font-semibold text-[22px] sm:text-[24px] leading-[30px] tracking-[-0.12px] text-[var(--color-text-primary,#0f2a1d)] whitespace-nowrap">
        Sleek
      </span>
    </span>
  );
}
