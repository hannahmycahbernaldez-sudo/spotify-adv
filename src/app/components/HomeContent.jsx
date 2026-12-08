
"use client";

import Link from "next/link";
import ArtistGrid from "./ArtistGrid";
import ProfileMenu from "./ProfileMenu";
import { useState } from "react";
import { Search, Download, Home } from "lucide-react";

export default function HomeContent() {
  const categories = ["All"];
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top Section */}
      <div className="mb-8 flex w-full min-w-0 items-center gap-4">

        {/* Left Side: Spotify Logo and All Button */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Spotify Logo */}
          <Link href="/home" aria-label="Spotify Home">
            <img
              src="/spotify.png"
              alt="Spotify Logo"
              className="h-10 w-10 object-contain"
            />
          </Link>

          {/* All Button */}
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                index === 0
                  ? "bg-white text-black"
                  : "bg-[#242424] text-white hover:bg-[#333333]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Home Navigation */}
        <Link
          href="/home"
          aria-label="Home"
          className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#242424] transition hover:bg-[#333333]"
        >
          <Home className="h-5 w-5 text-white" />
        </Link>

        {/* Search Bar */}
        <div className="flex h-13 min-w-0 flex-1 items-center rounded-full bg-[#1f1f1f] px-4 transition hover:bg-[#2a2a2a] focus-within:outline focus-within:outline-2 focus-within:outline-white">
          <Search
            aria-hidden="true"
            className="mr-3 h-5 w-5 shrink-0 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Which artist are you looking for?"
            aria-label="Search artists"
            className="min-w-0 w-full bg-transparent text-white outline-none placeholder:text-gray-300"
          />
        </div>

        {/* Right Side: Premium, Install App, Profile */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Explore Premium */}
          <Link
            href="/premium"
            className="shrink-0 whitespace-nowrap rounded-full bg-white px-5 py-2 text-sm font-bold text-black transition hover:scale-105"
          >
            Explore Premium
          </Link>

          {/* Install App */}
          <button
            type="button"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-gray-400 transition hover:text-gray-200"
          >
            <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
            Install App
          </button>

          {/* Profile Menu */}
          <ProfileMenu />
        </div>
      </div>

      {/* Popular Artists */}
      <section className="mb-12">
        <div className="mb-5">
          <h2 className="text-2xl font-bold">
            Popular Artists
          </h2>
        </div>

        <ArtistGrid search={search} />
      </section>
    </div>
  );
}
