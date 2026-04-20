"use client"

import { cn } from "@/lib/utils"

interface MemoryCardProps {
  id: number
  emoji: string
  isFlipped: boolean
  isMatched: boolean
  onClick: () => void
  disabled: boolean
}

export function MemoryCard({
  emoji,
  isFlipped,
  isMatched,
  onClick,
  disabled,
}: MemoryCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isMatched}
      className={cn(
        "relative aspect-square w-full cursor-pointer transition-all duration-300",
        "[perspective:1000px]",
        disabled && "cursor-not-allowed",
        isMatched && "cursor-default"
      )}
    >
      <div
        className={cn(
          "relative h-full w-full transition-transform duration-500",
          "[transform-style:preserve-3d]",
          (isFlipped || isMatched) && "[transform:rotateY(180deg)]"
        )}
      >
        {/* Back of card (question mark) */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center rounded-2xl",
            "bg-primary text-primary-foreground",
            "shadow-lg border-4 border-primary/80",
            "[backface-visibility:hidden]",
            "hover:scale-105 hover:shadow-xl transition-all duration-200",
            (isFlipped || isMatched) && "pointer-events-none"
          )}
        >
          <span className="text-4xl md:text-5xl font-bold select-none">?</span>
        </div>

        {/* Front of card (emoji) */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center rounded-2xl",
            "bg-card shadow-lg border-4",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            isMatched
              ? "border-accent bg-accent/10"
              : "border-border"
          )}
        >
          <span className="text-4xl md:text-6xl select-none">{emoji}</span>
        </div>
      </div>
    </button>
  )
}
