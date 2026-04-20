"use client"

import { useState, useEffect, useCallback } from "react"
import { MemoryCard } from "./memory-card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Trophy, Zap } from "lucide-react"

const EMOJIS = ["🎨", "🎮", "🎵", "🎬", "🎪", "🎯", "🎲", "🎸"]

interface Card {
  id: number
  emoji: string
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
  const pairs = [...EMOJIS, ...EMOJIS]
  const shuffled = shuffleArray(pairs)
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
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
    if (matches === EMOJIS.length && matches > 0) {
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

      if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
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
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mx-auto">
      {/* Stats Bar */}
      <div className="flex items-center justify-between w-full bg-card rounded-2xl p-4 shadow-md border border-border">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-chart-4" />
          <div className="text-sm">
            <span className="text-muted-foreground">Moves</span>
            <p className="font-bold text-lg text-foreground">{moves}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-chart-4" />
          <div className="text-sm">
            <span className="text-muted-foreground">Best</span>
            <p className="font-bold text-lg text-foreground">
              {bestScore ?? "-"}
            </p>
          </div>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Pairs</span>
          <p className="font-bold text-lg text-foreground">
            {matches}/{EMOJIS.length}
          </p>
        </div>
      </div>

      {/* Game Complete Overlay */}
      {gameComplete && (
        <div className="bg-accent/20 border-2 border-accent rounded-2xl p-6 text-center w-full animate-in fade-in zoom-in duration-300">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Congratulations!
          </h2>
          <p className="text-muted-foreground mb-4">
            You completed the game in <span className="font-bold text-primary">{moves}</span> moves!
            {bestScore === moves && (
              <span className="block text-accent font-semibold mt-1">
                New Best Score!
              </span>
            )}
          </p>
          <Button onClick={initializeGame} size="lg" className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Play Again
          </Button>
        </div>
      )}

      {/* Card Grid */}
      <div className="grid grid-cols-4 gap-3 w-full">
        {cards.map((card) => (
          <MemoryCard
            key={card.id}
            id={card.id}
            emoji={card.emoji}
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
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          New Game
        </Button>
      )}
    </div>
  )
}
