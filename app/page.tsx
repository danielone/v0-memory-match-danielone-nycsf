import { GameBoard } from "@/components/game-board"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-md">
        <header className="text-center mb-16">
          <h1 className="text-2xl font-light text-foreground tracking-tight mb-2">
            Memory
          </h1>
          <p className="text-sm text-muted-foreground">
            Match the pairs
          </p>
        </header>

        <GameBoard />

        <footer className="text-center mt-16">
          <p className="text-xs text-muted-foreground">
            Select two cards to reveal
          </p>
        </footer>
      </div>
    </main>
  )
}
