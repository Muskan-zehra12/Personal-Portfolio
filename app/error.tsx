"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-4 pt-24">
      <div className="surface max-w-xl p-8 text-center">
        <p className="eyebrow">Error</p>
        <h1 className="mt-3 text-3xl font-semibold">Something failed to load.</h1>
        <p className="mt-4 text-muted-foreground">The portfolio content is still available. Try refreshing this view.</p>
        <button type="button" className="button button-primary mt-6" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
