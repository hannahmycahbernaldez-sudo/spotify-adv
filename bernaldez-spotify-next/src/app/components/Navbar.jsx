
"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between bg-black text-white px-5 py-2">

      {/* Left side */}
      <div className="flex items-center gap-4">

      {/* Spotify logo */}
      <img
        src="/spotify.png"
        alt="Spotify Logo"
        className="w-10 h-10"
      />

        {/* Home button */}
        <button className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
          <span className="text-xl">⌂</span>
        </button>

        {/* Search bar */}
        <div className="flex items-center bg-gray-800 rounded-full px-4 py-3 w-[500px] hover:bg-gray-700">

          <span className="mr-3 text-gray-400 text-xl">⌕</span>

          <input
            type="text"
            placeholder="What do you want to play?"
            className="bg-transparent outline-none text-white w-full"
          />

        </div>

      </div>

      {/* Right side */}
      <div className="flex items-center gap-5 text-sm font-bold text-gray-300">

        <button className="hover:text-white">Premium</button>
        <button className="hover:text-white">Support</button>
        <button className="hover:text-white">Download</button>

        <div className="border-l border-gray-500 h-6"></div>

        <button className="hover:text-white">Install App</button>
        <button className="hover:text-white">Sign up</button>

        <Link
        href="/login"
        className="bg-white text-black px-6 py-3 rounded-full hover:scale-105"
      >
        Log in
      </Link>

      </div>

    </div>
  );
}
