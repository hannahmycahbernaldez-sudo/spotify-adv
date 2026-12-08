"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { allArtists } from "../artistprofile/artistData";
import { requireLogin } from "../utils/auth";

const trendingSongs = allArtists.map((artist) => ({
  artist,
  song: artist.popularSongs[0],
}));

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current" aria-hidden="true">
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  );
}

export default function Trending({ showAll = false }) {
  const router = useRouter();
  const songsToShow = showAll ? trendingSongs : trendingSongs.slice(0, 6);

  function handleSongClick(songName) {
    if (!requireLogin(router)) return;

    console.log("Selected song:", songName);
  }

  return (
    <section className="text-white">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">
          {showAll ? "All trending songs" : "Trending songs"}
        </h1>

        {showAll ? (
          <Link
            href="/"
            className="shrink-0 text-sm font-bold text-gray-400 hover:text-white"
          >
            Back to home
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="shrink-0 text-sm font-bold text-gray-400 hover:text-white"
          >
            Show all
          </button>
        )}
      </div>

      <div className="spotify-scrollbar -mx-2 flex gap-6 overflow-x-auto px-2 pb-4">
        {songsToShow.map(({ artist, song }) => {
          const artistHref = "/artistprofile/" + artist.slug;

          return (
            <article
              key={artist.slug}
              onClick={() => handleSongClick(song.title)}
              className="group min-w-[182px] max-w-[182px] cursor-pointer rounded-lg p-0 transition hover:bg-[#242424]"
            >
              <div className="relative mb-3">
                    <Image
                  src={song.image}
                  alt={song.title + " by " + artist.name}
                      width={182}
                      height={182}
                      unoptimized={song.image.startsWith("http")}
                  className="aspect-square w-full rounded-md object-cover shadow-lg"
                  loading="lazy"
                />

                <button
                  type="button"
                  aria-label={"Play " + song.title}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleSongClick(song.title);
                  }}
                  className="absolute bottom-2 right-2 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#1ed760] text-black opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
                >
                  <PlayIcon />
                </button>
              </div>

              <p className="truncate font-bold">{song.title}</p>
              <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();

              if (!requireLogin(router)) return;

              router.push(artistHref);
            }}
            className="mt-1 block w-full truncate text-left text-sm text-gray-400 hover:text-white hover:underline"
          >
            {artist.name}
          </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
