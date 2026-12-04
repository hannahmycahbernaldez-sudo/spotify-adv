"use client";

import { useRouter } from "next/navigation";
import ArtistGrid from "./ArtistGrid";
import FeaturedCharts from "./FeaturedCharts";
import ProfileMenu from "./ProfileMenu";

export default function HomeContent() {
  const categories = ["All", "Music", "Podcasts", "Audiobooks"];
  const router = useRouter();

  return (
    <div className="min-h-screen text-white">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-1 flex-wrap gap-3">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                index === 0
                  ? "bg-white text-black"
                  : "bg-[#242424] text-white hover:bg-[#333333]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <ProfileMenu />
      </div>

      <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-5">
          <h2 className="mb-5 text-2xl font-bold">Getting started</h2>

          <div className="relative flex min-h-61.25 flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-yellow-500 via-yellow-700 to-[#332000] p-5 transition hover:brightness-110">
            <div>
              <h3 className="mb-3 text-4xl font-extrabold">1. Start playing</h3>
              <p className="max-w-xs text-sm text-yellow-100 md:text-base">
                Search, browse, and play your favorite artists and creators.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-5">
              <button
                type="button"
                className="rounded-full bg-[#1ed760] px-5 py-2 font-bold text-black transition hover:scale-105"
              >
                Search
              </button>
              <button
                type="button"
                className="text-sm font-bold text-yellow-200 hover:underline"
              >
                Show more tips
              </button>
            </div>

            <img
              src="/spotify.png"
              alt="Spotify"
              className="absolute right-2 bottom-2 h-28 w-28 object-contain opacity-30"
            />
          </div>
        </section>

        <section className="min-w-0 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Featured Charts</h2>
            <button
              type="button"
              onClick={() => router.push("/charts")}
              className="text-sm font-bold text-gray-400 hover:text-white"
            >
              Show all
            </button>
          </div>

          <FeaturedCharts />
        </section>
      </div>

      <section className="mb-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Popular Artists</h2>
          <button
            type="button"
            onClick={() => router.push("/artists")}
            className="text-sm font-bold text-gray-400 hover:text-white"
          >
            Show all
          </button>
        </div>

        <ArtistGrid />
      </section>
    </div>
  );
}
