"use client"

import { cn } from "@/lib/utils"

interface MemoryCardProps {
  id: number
  symbol: string
  isFlipped: boolean
  isMatched: boolean
  onClick: () => void
  disabled: boolean
}

export function MemoryCard({
  symbol,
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
        "relative aspect-square w-full cursor-pointer",
        "[perspective:1000px]",
        disabled && "cursor-not-allowed",
        isMatched && "cursor-default"
      )}
    >
      <div
        className={cn(
          "relative h-full w-full transition-transform duration-400 ease-out",
          "[transform-style:preserve-3d]",
          (isFlipped || isMatched) && "[transform:rotateY(180deg)]"
        )}
      >
        {/* Back of card */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            "bg-muted border border-border",
            "[backface-visibility:hidden]",
            "transition-colors duration-200",
            "hover:bg-secondary",
            (isFlipped || isMatched) && "pointer-events-none"
          )}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-border" />
        </div>

        {/* Front of card */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            "bg-card border border-border",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            isMatched && "opacity-40"
          )}
        >
          <div className="text-foreground">
            {symbol === "circle" && (
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-current" />
            )}
            {symbol === "square" && (
              <div className="w-7 h-7 md:w-9 md:h-9 border-2 border-current" />
            )}
            {symbol === "triangle" && (
              <div 
                className="w-0 h-0 border-l-[14px] border-r-[14px] border-b-[24px] md:border-l-[18px] md:border-r-[18px] md:border-b-[32px] border-l-transparent border-r-transparent border-b-current"
              />
            )}
            {symbol === "diamond" && (
              <div className="w-6 h-6 md:w-8 md:h-8 border-2 border-current rotate-45" />
            )}
            {symbol === "cross" && (
              <div className="relative w-8 h-8 md:w-10 md:h-10">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-current -translate-y-1/2" />
                <div className="absolute left-1/2 top-0 w-0.5 h-full bg-current -translate-x-1/2" />
              </div>
            )}
            {symbol === "halfcircle" && (
              <div className="w-8 h-4 md:w-10 md:h-5 border-2 border-current border-b-0 rounded-t-full" />
            )}
            {symbol === "rectangle" && (
              <div className="w-10 h-5 md:w-12 md:h-6 border-2 border-current" />
            )}
            {symbol === "line" && (
              <div className="w-10 h-0.5 md:w-12 bg-current -rotate-45" />
            )}
          </div>
        </div>
      </div>
    </button>
  )
}
