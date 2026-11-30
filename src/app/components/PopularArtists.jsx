
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { requireLogin } from "../utils/auth";

export default function PopularArtists() {
  const router = useRouter();

  function handleArtistClick(artistName) {
    if (!requireLogin(router)) return;

    // Continue to artist page if logged in
    console.log("Selected artist:", artistName);
  }

  return (
    <div className="text-white mt-10">

      {/* Section title */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold">Popular Artists</h1>

        <button className="text-sm font-bold text-gray-400 hover:text-white">
          Show all
        </button>
      </div>

      {/* Artist cards */}
      <div className="flex gap-5 overflow-x-auto pb-4">

        {/* Artist 1 */}
        <div
          onClick={() => handleArtistClick("Cup of Joe")}
          className="min-w-42.5 max-w-42.5 p-3 hover:bg-[#242424] rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/joe.png"
              alt="Cup of Joe"
              className="w-full aspect-square object-cover rounded-full"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleArtistClick("Cup of Joe");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>

          <Link
            href="/artistprofile/cup-of-joe"
            onClick={(e) => e.stopPropagation()}
            className="font-bold truncate hover:underline block"
          >
            Cup of Joe
          </Link>
          <p className="text-gray-400 text-sm mt-1">Artist</p>
        </div>

        {/* Artist 2 */}
        <div
          onClick={() => handleArtistClick("Jennie Kim")}
          className="min-w-42.5 max-w-42.5 p-3 hover:bg-[#242424] rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/jennie.png"
              alt="Jennie Kim"
              className="w-full aspect-square object-cover rounded-full"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleArtistClick("Jennie Kim");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>

          <Link
            href="/artistprofile/jennie"
            onClick={(e) => e.stopPropagation()}
            className="font-bold truncate hover:underline block"
          >
            Jennie Kim
          </Link>
          <p className="text-gray-400 text-sm mt-1">Artist</p>
        </div>

        {/* Artist 3 */}
        <div
          onClick={() => handleArtistClick("Taylor Swift")}
          className="min-w-42.5 max-w-42.5 p-3 hover:bg-[#242424] rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/taylor.png"
              alt="Taylor Swift"
              className="w-full aspect-square object-cover rounded-full"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleArtistClick("Taylor Swift");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>

          <Link
            href="/artistprofile/taylor-swift"
            onClick={(e) => e.stopPropagation()}
            className="font-bold truncate hover:underline block"
          >
            Taylor Swift
          </Link>
          <p className="text-gray-400 text-sm mt-1">Artist</p>
        </div>

        {/* Artist 4 */}
        <div
          onClick={() => handleArtistClick("Niki")}
          className="min-w-42.5 max-w-42.5 p-3 hover:bg-[#242424] rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/niki.png"
              alt="Niki"
              className="w-full aspect-square object-cover rounded-full"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleArtistClick("Niki");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>

          <Link
            href="/artistprofile/niki"
            onClick={(e) => e.stopPropagation()}
            className="font-bold truncate hover:underline block"
          >
            Niki
          </Link>
          <p className="text-gray-400 text-sm mt-1">Artist</p>
        </div>

        {/* Artist 5 */}
        <div
          onClick={() => handleArtistClick("Ariana Grande")}
          className="min-w-42.5 max-w-42.5 p-3 hover:bg-[#242424] rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/ariana.png"
              alt="Ariana Grande"
              className="w-full aspect-square object-cover rounded-full"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleArtistClick("Ariana Grande");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>

          <Link
            href="/artistprofile/ariana-grande"
            onClick={(e) => e.stopPropagation()}
            className="font-bold truncate hover:underline block"
          >
            Ariana Grande
          </Link>
          <p className="text-gray-400 text-sm mt-1">Artist</p>
        </div>

      </div>
    </div>
  );
}
