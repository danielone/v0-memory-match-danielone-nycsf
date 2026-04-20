"use client"

import { useState, useEffect, useCallback } from "react"
import { MemoryCard } from "./memory-card"
import { Button } from "@/components/ui/button"

const SHAPES = [
  { symbol: "circle" },
  { symbol: "square" },
  { symbol: "triangle" },
  { symbol: "diamond" },
  { symbol: "cross" },
  { symbol: "halfcircle" },
  { symbol: "rectangle" },
  { symbol: "line" },
]

interface Card {
  id: number
  symbol: string
  isFlipped: boolean
  isMatched: boolean
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

function createCards(): Card[] {
  const pairs = [...SHAPES, ...SHAPES]
  const shuffled = shuffleArray(pairs)
  return shuffled.map((shape, index) => ({
    id: index,
    symbol: shape.symbol,
    isFlipped: false,
    isMatched: false,
  }))
}

export function GameBoard() {
  const [cards, setCards] = useState<Card[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [isChecking, setIsChecking] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [bestScore, setBestScore] = useState<number | null>(null)

  const initializeGame = useCallback(() => {
    setCards(createCards())
    setFlippedCards([])
    setMoves(0)
    setMatches(0)
    setIsChecking(false)
    setGameComplete(false)
  }, [])

  useEffect(() => {
    initializeGame()
    const saved = localStorage.getItem("memoryGameBestScore")
    if (saved) setBestScore(parseInt(saved, 10))
  }, [initializeGame])

  useEffect(() => {
    if (matches === SHAPES.length && matches > 0) {
      setGameComplete(true)
      if (!bestScore || moves < bestScore) {
        setBestScore(moves)
        localStorage.setItem("memoryGameBestScore", moves.toString())
      }
    }
  }, [matches, moves, bestScore])

  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsChecking(true)
      const [first, second] = flippedCards
      const firstCard = cards.find((c) => c.id === first)
      const secondCard = cards.find((c) => c.id === second)

      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === first || card.id === second
                ? { ...card, isMatched: true }
                : card
            )
          )
          setMatches((m) => m + 1)
          setFlippedCards([])
          setIsChecking(false)
        }, 400)
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === first || card.id === second
                ? { ...card, isFlipped: false }
                : card
            )
          )
          setFlippedCards([])
          setIsChecking(false)
        }, 800)
      }
    }
  }, [flippedCards, cards])

  const handleCardClick = (id: number) => {
    if (isChecking) return
    if (flippedCards.length >= 2) return
    if (flippedCards.includes(id)) return

    const card = cards.find((c) => c.id === id)
    if (!card || card.isMatched || card.isFlipped) return

    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    )
    setFlippedCards((prev) => [...prev, id])

    if (flippedCards.length === 1) {
      setMoves((m) => m + 1)
    }
  }

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-md mx-auto">
      {/* Stats */}
      <div className="flex items-center justify-center gap-12 w-full">
        <div className="text-center">
          <p className="text-3xl font-light text-foreground tracking-tight">{moves}</p>
          <span className="text-xs text-muted-foreground tracking-wide">moves</span>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="text-center">
          <p className="text-3xl font-light text-foreground tracking-tight">
            {bestScore ?? "—"}
          </p>
          <span className="text-xs text-muted-foreground tracking-wide">best</span>
        </div>
        <div className="w-px h-8 bg-border" />
        <div className="text-center">
          <p className="text-3xl font-light text-foreground tracking-tight">
            {matches}<span className="text-muted-foreground">/{SHAPES.length}</span>
          </p>
          <span className="text-xs text-muted-foreground tracking-wide">pairs</span>
        </div>
      </div>

      {/* Game Complete */}
      {gameComplete && (
        <div className="text-center py-8 border-t border-b border-border w-full">
          <p className="text-lg font-light text-foreground mb-1">
            Complete
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            {moves} moves
            {bestScore === moves && (
              <span className="text-primary ml-2">New best</span>
            )}
          </p>
          <Button 
            onClick={initializeGame} 
            variant="outline"
            className="text-sm tracking-wide"
          >
            Play again
          </Button>
        </div>
      )}

      {/* Card Grid */}
      <div className="grid grid-cols-4 gap-3 w-full">
        {cards.map((card) => (
          <MemoryCard
            key={card.id}
            id={card.id}
            symbol={card.symbol}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={() => handleCardClick(card.id)}
            disabled={isChecking || gameComplete}
          />
        ))}
      </div>

      {/* Reset */}
      {!gameComplete && (
        <button
          onClick={initializeGame}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wide"
        >
          Reset
        </button>
      )}
    </div>
  )
}
