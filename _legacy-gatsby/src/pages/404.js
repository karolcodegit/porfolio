import React from "react";
import { Link } from "gatsby";
import { pl } from "../content";

export default function NotFoundPage() {
  return (
    <main className="container-site flex min-h-[70vh] flex-col justify-center py-24">
      <h1 className="font-display text-4xl font-bold text-ink">404</h1>
      <p className="mt-3 text-ink-muted">
        Nie znaleziono strony / Page not found.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex w-fit rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-surface"
      >
        {pl.hero.brand}
      </Link>
    </main>
  );
}

export function Head() {
  return <title>404 — Karol Znojkiewicz</title>;
}
