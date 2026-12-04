"use client";

import { useRouter } from "next/navigation";
import ArtistGrid from "./ArtistGrid";

export default function PopularArtists() {
  const router = useRouter();

  return (
    <section className="mt-10 text-white">
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Popular Artists</h1>

        <button
          type="button"
          onClick={() => router.push("/artists")}
          className="text-sm font-bold text-gray-400 hover:text-white"
        >
          Show all
        </button>
      </div>

      <ArtistGrid layout="row" />
    </section>
  );
}
