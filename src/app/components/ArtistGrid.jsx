"use client";

import { useRouter } from "next/navigation";
import { allArtists } from "../artistprofile/artistData";
import { isLoggedIn } from "../utils/auth";

export default function ArtistGrid({
  artists = allArtists,
  layout = "grid",
}) {
  const router = useRouter();

  const isRow = layout === "row";

  const containerClassName = isRow
    ? "spotify-scrollbar -mx-2 flex gap-6 overflow-x-auto px-2 pb-4"
    : "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6";

  const cardClassName = isRow
    ? "min-w-[182px] max-w-[182px] rounded-lg p-0 transition hover:bg-[#242424]"
    : "rounded-lg p-3 transition hover:bg-[#242424]";

  function handleArtistClick(artist) {
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }

    router.push(`/artistprofile/${artist.slug}`);
  }

  return (
    <div className={containerClassName}>
      {artists.map((artist) => (
        <article
          key={artist.slug}
          className={cardClassName}
        >
          <button
            type="button"
            onClick={() => handleArtistClick(artist)}
            className="group relative mb-3 block w-full text-left"
          >
            <div className="aspect-square overflow-hidden rounded-full">
              <img
                src={artist.image}
                alt={`${artist.name} artist portrait`}
                className="h-full w-full object-cover shadow-lg transition group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <span className="absolute bottom-2 right-2 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#1ed760] text-black opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100">
              <svg
                viewBox="0 0 24 24"
                className="ml-1 h-6 w-6 fill-current"
                aria-hidden="true"
              >
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleArtistClick(artist)}
            className="block w-full truncate text-left font-bold hover:underline"
          >
            {artist.name}
          </button>

          <p className="mt-1 text-sm text-gray-400">
            Artist
          </p>
        </article>
      ))}
    </div>
  );
}
