
"use client";

import ArtistGrid from "./ArtistGrid";
import { MiniPlayer, QuickMix } from "./HomePlayer";
import MusicSearch from "./MusicSearch";
import ProfileMenu from "./ProfileMenu";
import Trending from "./Trending";

export default function HomeContent() {
  const categories = ["All"];

  return (
    <div className="min-h-screen pb-28 text-white">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex min-w-0 flex-wrap gap-3">
            {categories.map((category, index) => (
              <span
                key={category}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  index === 0
                    ? "bg-white text-black"
                    : "bg-[#242424] text-white hover:bg-[#333333]"
                }`}
              >
                {category}
              </span>
            ))}
          </div>

          <MusicSearch />
        </div>

        <ProfileMenu />
      </div>

      <QuickMix />
      <Trending inlineExpand />

      <section className="mb-12">
        <div className="mb-5">
          <h2 className="text-2xl font-semibold tracking-tight">
            Popular Artists
          </h2>
        </div>

        <ArtistGrid />
      </section>

      <MiniPlayer />
    </div>
  );
}
