"use client"

import { useState, useEffect, useCallback } from "react"
import { MemoryCard } from "./memory-card"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"

const SHAPES = [
  { symbol: "circle", color: "text-primary" },
  { symbol: "square", color: "text-accent" },
  { symbol: "triangle", color: "text-secondary" },
  { symbol: "diamond", color: "text-primary" },
  { symbol: "cross", color: "text-accent" },
  { symbol: "halfcircle", color: "text-secondary" },
  { symbol: "rectangle", color: "text-primary" },
  { symbol: "line", color: "text-accent" },
]

interface Card {
  id: number
  symbol: string
  color: string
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
    color: shape.color,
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
        }, 500)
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
        }, 1000)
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
    <div className="flex flex-col items-center gap-8 w-full max-w-lg mx-auto">
      {/* Stats Bar */}
      <div className="flex items-center justify-between w-full border-4 border-foreground bg-card p-4">
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Moves</span>
          <p className="font-black text-2xl text-foreground font-mono">{moves}</p>
        </div>
        <div className="w-px h-12 bg-foreground" />
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Best</span>
          <p className="font-black text-2xl text-foreground font-mono">
            {bestScore ?? "--"}
          </p>
        </div>
        <div className="w-px h-12 bg-foreground" />
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Pairs</span>
          <p className="font-black text-2xl text-foreground font-mono">
            {matches}/{SHAPES.length}
          </p>
        </div>
      </div>

      {/* Game Complete Overlay */}
      {gameComplete && (
        <div className="bg-secondary border-4 border-foreground p-8 text-center w-full">
          <h2 className="text-3xl font-black uppercase tracking-tight text-foreground mb-2">
            Complete
          </h2>
          <p className="text-muted-foreground font-mono mb-6">
            Solved in <span className="font-bold text-foreground">{moves}</span> moves
            {bestScore === moves && (
              <span className="block text-primary font-bold uppercase mt-2">
                New Record
              </span>
            )}
          </p>
          <Button 
            onClick={initializeGame} 
            size="lg" 
            className="gap-2 uppercase tracking-widest font-bold"
          >
            <RotateCcw className="w-4 h-4" />
            Play Again
          </Button>
        </div>
      )}

      {/* Card Grid */}
      <div className="grid grid-cols-4 gap-2 md:gap-3 w-full">
        {cards.map((card) => (
          <MemoryCard
            key={card.id}
            id={card.id}
            symbol={card.symbol}
            color={card.color}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={() => handleCardClick(card.id)}
            disabled={isChecking || gameComplete}
          />
        ))}
      </div>

      {/* Reset Button */}
      {!gameComplete && (
        <Button
          onClick={initializeGame}
          variant="outline"
          className="gap-2 uppercase tracking-widest font-bold border-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      )}
    </div>
  )
}
