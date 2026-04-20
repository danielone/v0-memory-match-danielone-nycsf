"use client"

import { cn } from "@/lib/utils"

interface MemoryCardProps {
  id: number
  symbol: string
  color: string
  isFlipped: boolean
  isMatched: boolean
  onClick: () => void
  disabled: boolean
}

export function MemoryCard({
  symbol,
  color,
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
        {/* Back of card */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            "bg-foreground",
            "border-4 border-foreground",
            "[backface-visibility:hidden]",
            "hover:bg-foreground/90 transition-colors duration-200",
            (isFlipped || isMatched) && "pointer-events-none"
          )}
        >
          <div className="w-6 h-6 md:w-8 md:h-8 bg-secondary rotate-45" />
        </div>

        {/* Front of card */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center",
            "bg-card border-4 border-foreground",
            "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            isMatched && "opacity-60"
          )}
        >
          <div className={cn("flex items-center justify-center", color)}>
            {symbol === "circle" && (
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-current" />
            )}
            {symbol === "square" && (
              <div className="w-10 h-10 md:w-14 md:h-14 bg-current" />
            )}
            {symbol === "triangle" && (
              <div 
                className="w-0 h-0 border-l-[24px] border-r-[24px] border-b-[42px] md:border-l-[32px] md:border-r-[32px] md:border-b-[56px] border-l-transparent border-r-transparent border-b-current"
              />
            )}
            {symbol === "diamond" && (
              <div className="w-10 h-10 md:w-12 md:h-12 bg-current rotate-45" />
            )}
            {symbol === "cross" && (
              <div className="relative w-12 h-12 md:w-16 md:h-16">
                <div className="absolute top-1/2 left-0 w-full h-3 md:h-4 bg-current -translate-y-1/2" />
                <div className="absolute left-1/2 top-0 w-3 md:w-4 h-full bg-current -translate-x-1/2" />
              </div>
            )}
            {symbol === "halfcircle" && (
              <div className="w-12 h-6 md:w-16 md:h-8 bg-current rounded-t-full" />
            )}
            {symbol === "rectangle" && (
              <div className="w-14 h-6 md:w-16 md:h-8 bg-current" />
            )}
            {symbol === "line" && (
              <div className="w-14 h-3 md:w-16 md:h-4 bg-current rotate-45" />
            )}
          </div>
        </div>
      </div>
    </button>
  )
}
