"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Heart,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { allArtists } from "../artistprofile/artistData";
import { requireLogin } from "../utils/auth";

const songs = allArtists.flatMap((artist) =>
  artist.popularSongs.map((song) => ({
    key: `${artist.slug}-${song.title}`,
    artist,
    song,
  })),
);

const HomePlayerContext = createContext(null);

export function HomePlayerProvider({ children }) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState(false);

  const currentSong = songs[currentIndex];

  function canPlay() {
    return requireLogin(router);
  }

  function toggleSong(artist, song) {
    if (!canPlay()) return;

    const nextKey = `${artist.slug}-${song.title}`;
    const nextIndex = songs.findIndex((item) => item.key === nextKey);

    if (nextIndex === currentIndex) {
      setIsPlaying((playing) => !playing);
      return;
    }

    setCurrentIndex(nextIndex >= 0 ? nextIndex : 0);
    setLiked(false);
    setIsPlaying(true);
  }

  function playMix() {
    if (!canPlay()) return;

    setCurrentIndex(0);
    setLiked(false);
    setIsPlaying(true);
  }

  function shuffleMix() {
    if (!canPlay()) return;

    let randomIndex = Math.floor(Math.random() * songs.length);

    if (songs.length > 1 && randomIndex === currentIndex) {
      randomIndex = (randomIndex + 1) % songs.length;
    }

    setCurrentIndex(randomIndex);
    setLiked(false);
    setIsPlaying(true);
  }

  function playNext() {
    if (!canPlay()) return;

    setCurrentIndex((index) => (index + 1) % songs.length);
    setLiked(false);
    setIsPlaying(true);
  }

  function playPrevious() {
    if (!canPlay()) return;

    setCurrentIndex((index) => (index - 1 + songs.length) % songs.length);
    setLiked(false);
    setIsPlaying(true);
  }

  function togglePlayback() {
    if (!canPlay()) return;

    setIsPlaying((playing) => !playing);
  }

  function toggleLike() {
    if (!canPlay()) return;

    setLiked((isLiked) => !isLiked);
  }

  return (
    <HomePlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        liked,
        toggleSong,
        playMix,
        shuffleMix,
        playNext,
        playPrevious,
        togglePlayback,
        toggleLike,
      }}
    >
      {children}
    </HomePlayerContext.Provider>
  );
}

export function useHomePlayer() {
  const context = useContext(HomePlayerContext);

  if (!context) {
    throw new Error("useHomePlayer must be used inside HomePlayerProvider");
  }

  return context;
}

export function QuickMix() {
  const { currentSong, isPlaying, playMix, shuffleMix } = useHomePlayer();

  return (
    <section className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-[#1ed760] via-[#78e89e] to-[#d8ffe5] p-6 text-black shadow-xl sm:p-8">
      <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/30 blur-2xl" aria-hidden="true" />

      <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-black/65">
            Quick mix
          </p>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Your next favorite song is here.
          </h1>
          <p className="mt-3 max-w-lg text-sm font-medium text-black/70 sm:text-base">
            Start a mix from the artists you already love, or shuffle the collection for a surprise.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={playMix}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? "Restart mix" : "Play mix"}
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:scale-105 hover:bg-[#242424]"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            {isPlaying ? "Playing mix" : "Play mix"}
          </button>
          <button
            type="button"
            onClick={shuffleMix}
            aria-label="Shuffle mix"
            className="inline-flex items-center gap-2 rounded-full border border-black/35 bg-white/35 px-5 py-3 text-sm font-bold text-black transition hover:bg-white/60"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            Shuffle
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-7 flex items-center gap-3 rounded-xl bg-black/10 p-3 text-sm">
        <Image
          className="h-12 w-12 rounded-lg object-cover shadow-md"
          src={currentSong.song.image}
          alt=""
          width={48}
          height={48}
          unoptimized={currentSong.song.image.startsWith("http")}
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-black/55">
            {isPlaying ? "Now playing" : "Ready to play"}
          </p>
          <p className="truncate font-bold">{currentSong.song.title}</p>
          <p className="truncate text-black/65">{currentSong.artist.name}</p>
        </div>
      </div>
    </section>
  );
}

export function MiniPlayer() {
  const {
    currentSong,
    isPlaying,
    liked,
    playNext,
    playPrevious,
    togglePlayback,
    toggleLike,
  } = useHomePlayer();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#181818]/95 px-3 py-3 text-white shadow-[0_-8px_24px_rgb(0_0_0_/_25%)] backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 sm:gap-5">
        <Image
          className="h-12 w-12 shrink-0 rounded-md object-cover sm:h-14 sm:w-14"
          src={currentSong.song.image}
          alt=""
          width={56}
          height={56}
          unoptimized={currentSong.song.image.startsWith("http")}
        />

        <div className="min-w-0 flex-1">
          <Link
            href={`/artistprofile/${currentSong.artist.slug}`}
            className="block truncate text-sm font-bold hover:underline"
          >
            {currentSong.song.title}
          </Link>
          <p className="truncate text-xs text-gray-400">{currentSong.artist.name}</p>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggleLike}
            aria-label={liked ? "Unlike song" : "Like song"}
            className={`hidden rounded-full p-2 transition hover:bg-white/10 sm:inline-flex ${liked ? "text-[#1ed760]" : "text-gray-400"}`}
          >
            <Heart className={`h-5 w-5 ${liked ? "fill-current" : ""}`} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={playPrevious}
            aria-label="Previous song"
            className="rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <SkipBack className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause song" : "Play song"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={playNext}
            aria-label="Next song"
            className="rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <SkipForward className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
