"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { allArtists } from "../artistprofile/artistData";
import { isLoggedIn } from "../utils/auth";

export default function ArtistGrid({ artists = allArtists, layout = "grid" }) {
  const router = useRouter();
  const isRow = layout === "row";
  const containerClassName = isRow
    ? "spotify-scrollbar -mx-2 flex gap-6 overflow-x-auto px-2 pb-4"
    : "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6";
  const cardClassName = isRow
    ? "min-w-[182px] max-w-[182px] rounded-lg p-0 transition hover:bg-[#242424]"
    : "rounded-lg p-3 transition hover:bg-[#242424]";

  function handleArtistClick(event) {
    if (!isLoggedIn()) {
      event.preventDefault();
      router.push("/login");
    }
  }

  return (
    <div className={containerClassName}>
      {artists.map((artist) => {
        const artistHref = `/artistprofile/${artist.slug}`;

        return (
          <article key={artist.slug} className={cardClassName}>
            <div className="group relative mb-3">
              <Link
                href={artistHref}
                onClick={handleArtistClick}
                className="block aspect-square overflow-hidden rounded-full"
              >
                <Image
                  src={artist.image}
                  alt={`${artist.name} artist portrait`}
                  width={300}
                  height={300}
                  unoptimized={artist.image.startsWith("http")}
                  className="h-full w-full object-cover shadow-lg transition group-hover:scale-105"
                />
              </Link>

              <Link
                href={artistHref}
                onClick={handleArtistClick}
                aria-label={`Open ${artist.name} artist profile`}
                className="absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#1ed760] text-black opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100"
              >
                <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </Link>
            </div>

            <Link
              href={artistHref}
              onClick={handleArtistClick}
              className="block truncate font-semibold hover:underline"
            >
              {artist.name}
            </Link>
            <p className="mt-1 text-sm text-gray-400">Artist</p>
          </article>
        );
      })}
    </div>
  );
}
