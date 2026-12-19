import { cn } from "@/lib/utils";

type CheckItemProps = {
  text: string;
  className?: string;
};

export function CheckItem({ text, className }: CheckItemProps) {
  return (
    <div className={cn("inline-flex items-center gap-[10px]", className)}>
      <span
        className="inline-flex size-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[var(--color-brand-primary,#0b6b45)]"
        aria-hidden="true"
      >
        <img src="/figma/icon-check.svg" alt="" width={15} height={15} />
      </span>
      <span className="text-[15px] sm:text-[16px] leading-[26px] text-[var(--color-text-primary,#0f2a1d)]">
        {text}
      </span>
    </div>
  );
}
