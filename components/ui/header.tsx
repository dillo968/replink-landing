"use client";

import { useState, useEffect } from "react";
import Logo from "./logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? "shadow-[0_1px_0_0_#e5e7eb]" : ""
      }`}
    >
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="flex h-16 items-center justify-between">

          <Logo />

          <nav className="hidden items-center gap-8 md:flex">
            <a className="text-sm text-gray-500 transition hover:text-gray-900" href="#how-it-works">
              How It Works
            </a>
            <a className="text-sm text-gray-500 transition hover:text-gray-900" href="#what-you-earn">
              What You Receive
            </a>
          </nav>

          <a
            href="/apply"
            className="inline-flex h-10 items-center justify-center rounded bg-blue-700 px-5 text-sm font-medium text-white transition hover:bg-blue-800"
          >
            See If I Qualify
          </a>

        </div>
      </div>
    </header>
  );
}
