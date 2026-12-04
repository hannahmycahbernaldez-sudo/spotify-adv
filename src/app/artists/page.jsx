
"use client";

import { useRouter } from "next/navigation";
import ArtistGrid from "../components/ArtistGrid";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { allArtists } from "../artistprofile/artistData";

export default function ArtistsPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <div className="flex min-h-0 flex-1 gap-2 p-1">
        <Sidebar />

        <main className="min-w-0 flex-1 overflow-auto rounded-lg bg-[#121212] p-6 text-white">
          <button
            type="button"
            onClick={() => router.push("/home")}
            className="text-sm font-bold text-gray-400 hover:text-white"
          >
            ← Back to home
          </button>

          <div className="mb-8 mt-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#1ed760]">
              Artist directory
            </p>

            <h1 className="text-4xl font-extrabold">
              All artists
            </h1>

            <p className="mt-2 text-gray-400">
              Browse all {allArtists.length} artists available in Spotify Clone.
            </p>
          </div>

          <ArtistGrid artists={allArtists} />
        </main>
      </div>
    </div>
  );
}
