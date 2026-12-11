
"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ArtistGrid from "../components/ArtistGrid";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { allArtists } from "../artistprofile/artistData";
import { isLoggedIn } from "../utils/auth";

export default function ArtistsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-gray-400">
          Loading artists...
        </div>
      }
    >
      <ArtistsDirectory />
    </Suspense>
  );
}

function ArtistsDirectory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchTerm = (searchParams.get("search") || "").trim();

  const filteredArtists = searchTerm
    ? allArtists.filter((artist) =>
        `${artist.name} ${artist.slug}`.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : allArtists;

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <div className="flex min-h-0 flex-1 gap-2 p-1">
        <Sidebar />

        <main className="min-w-0 flex-1 overflow-auto rounded-lg bg-[#121212] p-6 text-white">
          <button
            type="button"
            onClick={() => router.push(isLoggedIn() ? "/home" : "/")}
            className="text-sm font-medium text-gray-300 hover:text-white"
          >
            ← Back to home
          </button>

          <div className="mb-8 mt-6">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#1ed760]">
              Artist directory
            </p>

            <h1 className="text-4xl font-semibold leading-tight">
              All artists
            </h1>

            <p className="mt-2 text-gray-400">
              {searchTerm
                ? `Showing ${filteredArtists.length} result${filteredArtists.length === 1 ? "" : "s"} for “${searchTerm}”.`
                : `Browse all ${allArtists.length} artists available in Spotify Clone.`}
            </p>
          </div>

          {filteredArtists.length > 0 ? (
            <ArtistGrid artists={filteredArtists} />
          ) : (
            <p className="rounded-lg bg-[#242424] p-6 text-gray-400">
              No artists match your search.
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
