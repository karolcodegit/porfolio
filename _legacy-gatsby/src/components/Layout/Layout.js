import React from "react";
import Nav from "../Nav/Nav";

export default function Layout({ content, children }) {
  return (
    <div className="min-h-screen">
      <Nav content={content} />
      <main id="main">{children}</main>
      <footer className="border-t border-line/60 py-10">
        <div className="container-site flex flex-col gap-2 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{content.footer.rights}</p>
          <p className="font-display text-ink/70">{content.hero.brand}</p>
        </div>
      </footer>
    </div>
  );
}
