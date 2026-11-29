"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Home, Search } from "lucide-react";
import { clearSession, isLoggedIn } from "../utils/auth";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setLoggedIn(isLoggedIn());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleLogout = () => {
    clearSession();
    setLoggedIn(false);
  };

  return (
    <nav className="flex items-center justify-between gap-4 bg-black px-5 py-2 text-white">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Link href="/" aria-label="Spotify home" className="shrink-0">
          <img src="/spotify.png" alt="Spotify Logo" className="h-10 w-10" />
        </Link>

        <Link
          href="/"
          aria-label="Home"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700"
        >
          <Home aria-hidden="true" className="h-6 w-6" />
        </Link>

        <div className="flex min-w-0 max-w-[500px] flex-1 items-center rounded-full bg-gray-800 px-4 py-3 hover:bg-gray-700">
          <Search aria-hidden="true" className="mr-3 h-5 w-5 shrink-0 text-gray-400" />
          <input
            type="text"
            placeholder="What do you want to play?"
            aria-label="Search music"
            className="w-full bg-transparent text-white outline-none"
          />
        </div>
      </div>

      <div className="hidden items-center gap-5 text-sm font-bold text-gray-300 xl:flex">
        <button type="button" className="hover:text-white">Premium</button>
        <button type="button" className="hover:text-white">Support</button>
        <button type="button" className="hover:text-white">Download</button>

        <div className="h-6 border-l border-gray-500" />

        <button type="button" className="hover:text-white">Install App</button>

        {!loggedIn && (
          <Link href="/signup" className="hover:text-white">
            Sign up
          </Link>
        )}

        {loggedIn ? (
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full bg-white px-6 py-3 text-black hover:scale-105"
          >
            Log out
          </button>
        ) : (
          <Link
            href="/login"
            className="rounded-full bg-white px-6 py-3 text-black hover:scale-105"
          >
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}
