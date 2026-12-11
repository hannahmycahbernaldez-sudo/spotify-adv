"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Home, Search } from "lucide-react";
import { clearSession, isLoggedIn } from "../utils/auth";

export default function Navbar() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setLoggedIn(isLoggedIn());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleLogout = () => {
    clearSession();
    setLoggedIn(false);
    router.replace("/");
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();

    router.push(query ? `/artists?search=${encodeURIComponent(query)}` : "/artists");
  };

  return (
    <nav className="flex h-[72px] shrink-0 items-center justify-between gap-4 bg-black pl-8 pr-2 text-white">
      <div className="flex min-w-0 flex-1 items-center">
        <Link href="/" aria-label="Spotify home" className="mr-6 shrink-0">
          <Image
            src="/spotify.png"
            alt="Spotify logo"
            width={36}
            height={36}
            className="h-9 w-9"
            priority
          />
        </Link>

        <Link
          href="/"
          aria-label="Home"
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#1f1f1f] hover:bg-[#2a2a2a]"
        >
          <Home aria-hidden="true" className="h-6 w-6" />
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="ml-2 flex h-[52px] min-w-0 max-w-[500px] flex-1 items-center rounded-full bg-[#1f1f1f] px-4 hover:bg-[#2a2a2a]"
        >
          <Search
            aria-hidden="true"
            className="mr-3 h-5 w-5 shrink-0 text-gray-400"
          />
          <input
            type="text"
            placeholder="What do you want to play?"
            aria-label="Search music"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="min-w-0 w-full bg-transparent text-white outline-none placeholder:text-gray-300"
          />
          <span
            className="ml-3 border-l border-gray-500/70 pl-3 text-gray-300"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-none stroke-current"
              strokeWidth="1.8"
            >
              <path d="M4 7.5h16v10H4z" />
              <path d="M7 7.5 8.5 5h7L17 7.5M9 12h6" />
            </svg>
          </span>
        </form>
      </div>

      <div className="hidden shrink-0 items-center gap-[21px] text-base font-bold text-gray-300 xl:flex">
        <Link href="/premium" className="hover:text-white">
          Premium
        </Link>
        <Link href="/support" className="hover:text-white">
          Support
        </Link>
        <Link href="/download" className="hover:text-white">
          Download
        </Link>

        <div className="h-6 border-l border-gray-500" />

        <Link href="/download" className="flex items-center gap-2 hover:text-white">
          <Download aria-hidden="true" className="h-4 w-4" />
          Install App
        </Link>

        {!loggedIn && (
          <Link href="/signup" className="hover:text-white">
            Sign up
          </Link>
        )}

        {loggedIn ? (
          <button
            type="button"
            onClick={handleLogout}
            className="flex h-[50px] w-[114px] items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
          >
            Log out
          </button>
        ) : (
          <Link
            href="/login"
            className="flex h-[50px] w-[114px] items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
          >
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}
