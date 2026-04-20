import { GameBoard } from "@/components/game-board"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-lg">
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-4 h-4 bg-primary" />
            <div className="w-4 h-4 bg-secondary" />
            <div className="w-4 h-4 bg-accent" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-3 text-balance">
            Memory Match
          </h1>
          <p className="text-muted-foreground uppercase tracking-widest text-sm font-mono">
            Find the matching pairs
          </p>
        </header>

        <GameBoard />

        <footer className="text-center mt-10 text-xs text-muted-foreground uppercase tracking-widest font-mono border-t-2 border-foreground pt-6">
          <p>Click cards to reveal shapes</p>
        </footer>
      </div>
    </main>
  )
}
