"use client";

import { useRouter } from "next/navigation";
import { allArtists } from "../artistprofile/artistData";
import { isLoggedIn } from "../utils/auth";
import ArtistGrid from "./ArtistGrid";

export default function PopularArtists() {
  const router = useRouter();

  function handleShowAll() {
    router.push(isLoggedIn() ? "/artists" : "/login");
  }

  return (
    <section className="mt-16 text-white">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Popular artists</h2>

        <button
          type="button"
          onClick={handleShowAll}
          className="shrink-0 text-sm font-medium text-gray-300 hover:text-white"
        >
          Show all
        </button>
      </div>

      <ArtistGrid artists={allArtists} layout="row" />
    </section>
  );
}
