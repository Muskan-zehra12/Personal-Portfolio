import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4 pt-24">
      <div className="surface max-w-xl p-8 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-semibold">This page is not available.</h1>
        <p className="mt-4 text-muted-foreground">Return to the portfolio to explore verified projects, skills, and contact details.</p>
        <Link href="/" className="button button-primary mt-6">
          Back Home
        </Link>
      </div>
    </main>
  );
}
