"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Pause, Play } from "lucide-react";
import { MiniPlayer, useHomePlayer } from "../components/HomePlayer";
import MusicSearch from "../components/MusicSearch";
import ProfileMenu from "../components/ProfileMenu";
import { isLoggedIn } from "../utils/auth";

const accentClasses = {
  "#4e6572": "from-[#4e6572]",
  "#4f6670": "from-[#4f6670]",
  "#516766": "from-[#516766]",
  "#526e70": "from-[#526e70]",
  "#556b63": "from-[#556b63]",
  "#5d6477": "from-[#5d6477]",
  "#5e6872": "from-[#5e6872]",
  "#5e6a66": "from-[#5e6a66]",
  "#625e71": "from-[#625e71]",
  "#64725f": "from-[#64725f]",
  "#655b56": "from-[#655b56]",
  "#65735b": "from-[#65735b]",
  "#694d43": "from-[#694d43]",
  "#6a6075": "from-[#6a6075]",
  "#6c625b": "from-[#6c625b]",
  "#6c6872": "from-[#6c6872]",
  "#6d573f": "from-[#6d573f]",
  "#6d6258": "from-[#6d6258]",
  "#6f4f3a": "from-[#6f4f3a]",
  "#6f5b66": "from-[#6f5b66]",
  "#725c52": "from-[#725c52]",
  "#735e6b": "from-[#735e6b]",
  "#75566e": "from-[#75566e]",
  "#756052": "from-[#756052]",
  "#75645b": "from-[#75645b]",
  "#76543f": "from-[#76543f]",
  "#76624f": "from-[#76624f]",
  "#77694c": "from-[#77694c]",
  "#785c66": "from-[#785c66]",
  "#80616a": "from-[#80616a]",
  "#8a624f": "from-[#8a624f]",
  "#8b765e": "from-[#8b765e]",
};

function ArtistProfileContent({ artist }) {
  const router = useRouter();
  const [isFollowing, setIsFollowing] = useState(false);
  const { currentSong, isPlaying, toggleSong } = useHomePlayer();
  const accentClass = accentClasses[artist.accent] || "from-[#3d2c26]";
  const topSong = artist.popularSongs[0];
  const isArtistPlaying =
    isPlaying &&
    currentSong.artist.slug === artist.slug &&
    currentSong.song.title === topSong.title;

  function handleBackHome(event) {
    event.preventDefault();
    router.push(isLoggedIn() ? "/home" : "/");
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="min-h-screen bg-black p-6 pb-28 text-white">
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Link
              href="/home"
              onClick={handleBackHome}
              className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              All
            </Link>

            <MusicSearch />
          </div>
          <ProfileMenu />
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl bg-[#121212]">
          <Link
            href="/home"
            onClick={handleBackHome}
            className="mb-4 ml-[clamp(1.5rem,5vw,4rem)] mt-5 inline-flex items-center rounded-full bg-[#242424] px-4 py-2 text-sm font-semibold text-[#b3b3b3] transition-[background,color,transform] hover:scale-105 hover:bg-[#333333] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            ← Back to home
          </Link>

          <section
            className={`relative isolate flex min-h-[23rem] items-end gap-8 overflow-hidden bg-gradient-to-b ${accentClass} to-[#121212] px-[clamp(1.5rem,5vw,4rem)] pb-10 pt-12 max-[700px]:min-h-0 max-[700px]:flex-col max-[700px]:items-start max-[700px]:gap-6 max-[700px]:pb-8 max-[700px]:pt-8`}
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 to-black/40"
              aria-hidden="true"
            />

            <div className="relative z-10 h-[12.5rem] w-[12.5rem] shrink-0 overflow-hidden rounded-lg bg-[#282828] shadow-[0_0.75rem_2rem_rgb(0_0_0_/_35%)] max-[700px]:h-[min(13rem,60vw)] max-[700px]:w-[min(13rem,60vw)]">
              <Image
                className="h-full w-full object-cover"
                src={artist.image}
                alt={artist.name}
                width={500}
                height={500}
                unoptimized={artist.image.startsWith("http")}
              />
            </div>

            <div className="relative z-10 min-w-0">
              <p className="mb-[0.65rem] flex items-center gap-[0.45rem] text-sm font-semibold text-white">
                <span
                  className="inline-flex h-[1.15rem] w-[1.15rem] items-center justify-center rounded-full bg-[#2d8cff] text-[0.7rem]"
                  aria-hidden="true"
                >
                  ✓
                </span>
                Verified artist
              </p>

              <h1 className="m-0 break-words text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-white">
                <Link
                  className="text-inherit no-underline hover:underline hover:decoration-[0.08em] hover:underline-offset-[0.12em]"
                  href={`/artistprofile/${artist.slug}`}
                >
                  {artist.name}
                </Link>
              </h1>
              <p className="mt-4 text-[0.9375rem] text-[#e6e6e6]">
                {artist.monthlyListeners} monthly listeners
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 max-[420px]:gap-2">
                <button
                  type="button"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1ed760] px-5 text-sm font-semibold text-black transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  onClick={() => toggleSong(artist, topSong)}
                >
                  {isArtistPlaying ? (
                    <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  )}
                  {isArtistPlaying ? "Pause" : "Play"}
                </button>

                <button
                  type="button"
                  aria-pressed={isFollowing}
                  className={`inline-flex h-12 items-center rounded-full border px-5 text-sm font-semibold transition-[background,border-color,color,transform] duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isFollowing ? "border-[#1ed760] bg-[#1ed760]/10 text-[#1ed760]" : "border-white/25 bg-[#242424] text-white hover:bg-[#333333]"}`}
                  onClick={() => setIsFollowing((following) => !following)}
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>

                <a
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#242424] p-0 text-[#b3b3b3] no-underline transition-[background,transform,color] duration-150 hover:scale-105 hover:bg-[#333333] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  href={artist.spotifyUrl || "https://open.spotify.com/"}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${artist.name} on Spotify`}
                >
                  <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <section className="px-[clamp(1.5rem,5vw,4rem)] pb-2 pt-9 max-[700px]:pt-8">
            <h2 className="m-0 mb-4 text-2xl font-semibold leading-tight text-white">
              Popular
            </h2>

            <div className="grid gap-[0.15rem]">
              {artist.popularSongs.map((song, index) => {
                const isSongPlaying =
                  isPlaying &&
                  currentSong.key === `${artist.slug}-${song.title}`;

                return (
                  <article
                    className="group grid min-h-[4.25rem] cursor-pointer grid-cols-[1.75rem_3.25rem_minmax(0,1fr)_auto_auto_auto] items-center gap-4 rounded-[0.35rem] px-3 py-2 text-[#b3b3b3] transition-[background,color] duration-150 hover:bg-[#2a2a2a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white max-[700px]:grid-cols-[1.25rem_2.75rem_minmax(0,1fr)_auto_auto] max-[700px]:gap-[0.7rem] max-[420px]:grid-cols-[1.25rem_2.75rem_minmax(0,1fr)_auto] max-[420px]:px-2"
                    key={song.title}
                    tabIndex={0}
                    aria-label={`${isSongPlaying ? "Pause" : "Play"} ${song.title}`}
                    onClick={() => toggleSong(artist, song)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleSong(artist, song);
                      }
                    }}
                  >
                    <span className="text-center text-sm">{index + 1}</span>
                    <Image
                      className="h-[3.25rem] w-[3.25rem] rounded-[0.2rem] object-cover max-[700px]:h-[2.75rem] max-[700px]:w-[2.75rem]"
                      src={song.image}
                      alt=""
                      width={100}
                      height={100}
                      unoptimized={song.image.startsWith("http")}
                    />
                    <div className="grid min-w-0 gap-1">
                      <span className="truncate text-[0.95rem] font-semibold text-white">
                        {song.title}
                      </span>
                      <Link
                        className="block w-fit max-w-full truncate text-[0.8125rem] text-[#b3b3b3] hover:text-white hover:underline"
                        href={`/artistprofile/${artist.slug}`}
                        onClick={(event) => event.stopPropagation()}
                      >
                        {artist.name}
                      </Link>
                    </div>
                    <span className="whitespace-nowrap text-[0.8125rem] max-[700px]:hidden">
                      {song.streams}
                    </span>
                    <span className="whitespace-nowrap text-[0.8125rem] max-[420px]:hidden">
                      {song.duration}
                    </span>
                    <button
                      type="button"
                      aria-label={`${isSongPlaying ? "Pause" : "Play"} ${song.title}`}
                      aria-pressed={isSongPlaying}
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-black transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isSongPlaying ? "bg-white" : "bg-[#1ed760]"}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleSong(artist, song);
                      }}
                    >
                      {isSongPlaying ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="px-[clamp(1.5rem,5vw,4rem)] pb-2 pt-10 max-[700px]:pt-8">
            <h2 className="m-0 mb-4 text-2xl font-semibold leading-tight text-white">
              Discography
            </h2>

            <div className="grid grid-cols-2 gap-8 max-[700px]:grid-cols-1">
              <div>
                <h3 className="m-0 mb-[0.9rem] text-[1.125rem] font-semibold text-white">
                  Albums
                </h3>
                {artist.discography.albums.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 max-[420px]:grid-cols-1">
                    {artist.discography.albums.map((item) => (
                      <article
                        className="min-w-0 rounded-[0.45rem] bg-[#181818] p-3 transition-[background,transform] duration-150 hover:-translate-y-[0.15rem] hover:bg-[#282828] max-[420px]:p-2.5"
                        key={`${item.title}-${item.year}`}
                      >
                        <Image
                          className="aspect-square w-full rounded-[0.25rem] object-cover"
                          src={item.image}
                          alt=""
                          width={300}
                          height={300}
                          unoptimized={item.image.startsWith("http")}
                        />
                        <p className="mb-1 mt-[0.7rem] text-xs font-semibold text-[#b3b3b3]">
                          {item.type}
                        </p>
                        <h4 className="truncate text-[0.9rem] font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-[0.3rem] text-[0.8rem] text-[#b3b3b3]">
                          {item.year}
                        </p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-[0.45rem] bg-[#181818] p-4 text-sm text-[#b3b3b3]">
                    No albums listed yet.
                  </p>
                )}
              </div>

              <div>
                <h3 className="m-0 mb-[0.9rem] text-[1.125rem] font-semibold text-white">
                  Singles
                </h3>
                {artist.discography.singles.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 max-[420px]:grid-cols-1">
                    {artist.discography.singles.map((item) => (
                      <article
                        className="min-w-0 rounded-[0.45rem] bg-[#181818] p-3 transition-[background,transform] duration-150 hover:-translate-y-[0.15rem] hover:bg-[#282828] max-[420px]:p-2.5"
                        key={`${item.title}-${item.year}`}
                      >
                        <Image
                          className="aspect-square w-full rounded-[0.25rem] object-cover"
                          src={item.image}
                          alt=""
                          width={300}
                          height={300}
                          unoptimized={item.image.startsWith("http")}
                        />
                        <p className="mb-1 mt-[0.7rem] text-xs font-semibold text-[#b3b3b3]">
                          {item.type}
                        </p>
                        <h4 className="truncate text-[0.9rem] font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="mt-[0.3rem] text-[0.8rem] text-[#b3b3b3]">
                          {item.year}
                        </p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-[0.45rem] bg-[#181818] p-4 text-sm text-[#b3b3b3]">
                    No singles listed yet.
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="px-[clamp(1.5rem,5vw,4rem)] pb-14 pt-10 max-[700px]:pt-8">
            <h2 className="m-0 mb-4 text-2xl font-semibold leading-tight text-white">
              About
            </h2>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(12rem,18rem)] gap-8 rounded-lg bg-[#181818] p-6 max-[700px]:grid-cols-1 max-[420px]:p-5">
              <p className="m-0 max-w-3xl text-[0.95rem] leading-[1.7] text-[#d3d3d3]">
                {artist.bio}
              </p>
              <div className="grid content-center gap-3 border-l border-[#3b3b3b] pl-6 max-[700px]:border-l-0 max-[700px]:border-t max-[700px]:pl-0 max-[700px]:pt-4">
                <div>
                  <p className="m-0 text-xs font-semibold uppercase tracking-[0.08em] text-[#b3b3b3]">
                    Monthly listeners
                  </p>
                  <p className="mt-[0.2rem] text-xl font-semibold text-white">
                    {artist.monthlyListeners}
                  </p>
                </div>
                <div>
                  <p className="m-0 text-xs font-semibold uppercase tracking-[0.08em] text-[#b3b3b3]">
                    Top track
                  </p>
                  <p className="mt-[0.2rem] text-xl font-semibold text-white">
                    {artist.popularSongs[0].title}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <MiniPlayer />
    </div>
  );
}

export default function ArtistProfile({ artist }) {
  return <ArtistProfileContent artist={artist} />;
}
