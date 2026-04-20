import { GameBoard } from "@/components/game-board"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-lg">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 text-balance">
            Memory Match
          </h1>
          <p className="text-muted-foreground text-lg">
            Flip cards to find matching pairs
          </p>
        </header>

        <GameBoard />

        <footer className="text-center mt-8 text-sm text-muted-foreground">
          <p>Click on cards to reveal them. Match all pairs to win!</p>
        </footer>
      </div>
    </main>
  )
}
