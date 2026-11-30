import Image from "next/image"
import { cn } from "@/lib/utils"

type SafeMoveIconSize = 20 | 24 | 32 | 36

interface SafeMoveBrandProps {
  iconSize?: SafeMoveIconSize
  tone?: "default" | "inverse"
  showTagline?: boolean
  priority?: boolean
  className?: string
  wordmarkClassName?: string
}

const ICON_SIZE_CLASSES: Record<SafeMoveIconSize, string> = {
  20: "size-5",
  24: "size-6",
  32: "size-8",
  36: "size-9",
}

const GAP_CLASSES: Record<SafeMoveIconSize, string> = {
  20: "gap-2",
  24: "gap-2",
  32: "gap-2.5",
  36: "gap-3",
}

const WORDMARK_SIZE_CLASSES: Record<SafeMoveIconSize, string> = {
  20: "text-sm",
  24: "text-base",
  32: "text-lg",
  36: "text-xl",
}

export function SafeMoveBrand({
  iconSize = 36,
  tone = "default",
  showTagline = false,
  priority = false,
  className,
  wordmarkClassName,
}: SafeMoveBrandProps) {
  const isInverse = tone === "inverse"

  return (
    <span className={cn("inline-flex items-center", GAP_CLASSES[iconSize], className)}>
      <Image
        src="/logo.png"
        alt=""
        width={iconSize}
        height={iconSize}
        sizes={`${iconSize}px`}
        priority={priority}
        className={cn(ICON_SIZE_CLASSES[iconSize], "shrink-0 object-contain")}
      />
      <span className="inline-flex flex-col leading-none">
        <span className="sr-only">SafeMove</span>
        <span
          aria-hidden="true"
          className={cn(
            "font-extrabold tracking-[-0.03em]",
            WORDMARK_SIZE_CLASSES[iconSize],
            isInverse ? "text-[var(--sm-on-brand)]" : "text-[var(--sm-ink)]",
            wordmarkClassName,
          )}
        >
          Safe<span className={isInverse ? "text-[var(--sm-brand-on-dark)]" : "text-[var(--sm-brand)]"}>Move</span>
        </span>
        {showTagline ? (
          <span
            aria-hidden="true"
            className={cn(
              "mt-1 text-[10px] font-semibold uppercase tracking-[0.12em]",
              isInverse ? "text-[var(--sm-inverse-muted)]" : "text-[var(--sm-muted)]",
            )}
          >
            Fisioterapia · Nutrição · Personal
          </span>
        ) : null}
      </span>
    </span>
  )
}
