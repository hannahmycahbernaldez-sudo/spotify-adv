"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { allArtists } from "../artistprofile/artistData";
import { isLoggedIn } from "../utils/auth";
import { useHomePlayer } from "./HomePlayer";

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

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
      <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </svg>
  );
}

export default function Trending({ showAll = false, inlineExpand = false }) {
  const router = useRouter();
  const { currentSong, isPlaying, toggleSong } = useHomePlayer();
  const [isExpanded, setIsExpanded] = useState(showAll);
  const displayAllSongs = showAll || isExpanded;
  const songsToShow = displayAllSongs ? trendingSongs : trendingSongs.slice(0, 6);

  return (
    <section className="text-white">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">
          {displayAllSongs ? "All trending songs" : "Trending songs"}
        </h1>

        {showAll ? (
          <Link
            href="/"
            className="shrink-0 text-sm font-bold text-gray-400 hover:text-white"
          >
            Back to home
          </Link>
        ) : inlineExpand ? (
          <button
            type="button"
            onClick={() => setIsExpanded((expanded) => !expanded)}
            className="shrink-0 text-sm font-bold text-gray-400 hover:text-white"
          >
            {isExpanded ? "Show less" : "Show all"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => router.push("/trending")}
            className="shrink-0 text-sm font-bold text-gray-400 hover:text-white"
          >
            Show all
          </button>
        )}
      </div>

      <div
        className={
          displayAllSongs
            ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            : "spotify-scrollbar -mx-2 flex gap-6 overflow-x-auto px-2 pb-4"
        }
      >
        {songsToShow.map(({ artist, song }) => {
          const artistHref = "/artistprofile/" + artist.slug;
          const isCurrentSong = currentSong.key === `${artist.slug}-${song.title}`;
          const isSongPlaying = isCurrentSong && isPlaying;

          return (
            <article
              key={artist.slug}
              onClick={() => toggleSong(artist, song)}
              className={`group cursor-pointer rounded-lg p-3 transition hover:bg-[#242424] ${displayAllSongs ? "min-w-0" : "min-w-[182px] max-w-[182px] p-0"}`}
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
                  aria-label={`${isSongPlaying ? "Pause" : "Play"} ${song.title}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleSong(artist, song);
                  }}
                  className="absolute bottom-2 right-2 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#1ed760] text-black opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
                >
                  {isSongPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>
              </div>

              <p className="truncate font-bold">{song.title}</p>
              <Link
                href={artistHref}
                onClick={(event) => {
                  event.stopPropagation();

                  if (!isLoggedIn()) {
                    event.preventDefault();
                    router.push("/login");
                  }
                }}
                className="mt-1 block truncate text-sm text-gray-400 hover:text-white hover:underline"
              >
                {artist.name}
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
