
"use client";

import ArtistGrid from "./ArtistGrid";
import ProfileMenu from "./ProfileMenu";

export default function HomeContent() {
  const categories = ["All"];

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

      <section className="mb-12">
        <div className="mb-5">
          <h2 className="text-2xl font-bold">
            Popular Artists
          </h2>
        </div>

        <ArtistGrid />
      </section>
    </div>
  );
}
