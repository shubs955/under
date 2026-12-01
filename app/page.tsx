export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-6xl font-bold tracking-tight sm:text-8xl">Under</h1>
      <p className="max-w-sm text-lg text-muted sm:text-xl">
        A daily guessing game. Get as close as you can without going over.
      </p>
      <p className="rounded-pill border border-current/20 px-4 py-1.5 font-mono text-sm uppercase tracking-widest">
        First game soon
      </p>
    </main>
  );
}
