
"use client";

import Link from "next/link";

export default function HomeContent() {
  const categories = ["All", "Music", "Podcasts", "Audiobooks"];

  return (
    <div className="text-white min-h-screen">

      {/* Categories */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((category, index) => (
          <button
            key={category}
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

      {/* Getting Started and Featured Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">

        {/* Getting Started */}
        <section className="lg:col-span-5">
          <h2 className="text-2xl font-bold mb-5">
            Getting started
          </h2>

          <div className="bg-linear-to-br from-yellow-500 via-yellow-700 to-[#332000] rounded-xl p-5 min-h-61.25 flex flex-col justify-between relative overflow-hidden hover:brightness-110 transition">

            <div>
              <h3 className="text-4xl font-extrabold mb-3">
                1. Start playing
              </h3>

              <p className="text-yellow-100 text-sm md:text-base max-w-xs">
                Search, browse, and play your favorite artists and creators.
              </p>
            </div>

            <div className="flex items-center gap-5 mt-6">
              <button className="bg-[#1ed760] text-black font-bold px-5 py-2 rounded-full hover:scale-105 transition">
                Search
              </button>

              <button className="text-yellow-200 font-bold text-sm hover:underline">
                Show more tips
              </button>
            </div>

            <img
              src="/spotify.png"
              alt="Spotify"
              className="absolute right-2 bottom-2 w-28 h-28 object-contain opacity-30"
            />
          </div>
        </section>

        {/* Featured Charts */}
        <section className="lg:col-span-7 min-w-0">

          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">
              Featured Charts
            </h2>

            <button className="text-sm font-bold text-gray-400 hover:text-white">
              Show all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            {/* Chart 1 */}
            <div className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] transition cursor-pointer group">
              <div className="relative mb-3">
                <img
                  src="/topsongp.png"
                  alt="Top Songs Philippines"
                  className="w-full aspect-square object-cover rounded-md"
                />

                <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </button>
              </div>

              <h3 className="font-bold text-sm">
                Top Songs Philippines
              </h3>

              <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                Your weekly update of the most played tracks in the Philippines.
              </p>
            </div>

            {/* Chart 2 */}
            <div className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] transition cursor-pointer group">
              <div className="relative mb-3">
                <img
                  src="/top50.png"
                  alt="Top 50 Philippines"
                  className="w-full aspect-square object-cover rounded-md"
                />

                <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </button>
              </div>

              <h3 className="font-bold text-sm">
                Top 50 Philippines
              </h3>

              <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                Your daily update of the most played tracks in the Philippines.
              </p>
            </div>

            {/* Chart 3 */}
            <div className="bg-[#181818] p-3 rounded-lg hover:bg-[#282828] transition cursor-pointer group">
              <div className="relative mb-3">
                <img
                  src="/50global.png"
                  alt="Top 50 Global"
                  className="w-full aspect-square object-cover rounded-md"
                />

                <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </button>
              </div>

              <h3 className="font-bold text-sm">
                Top 50 Global
              </h3>

              <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                Your daily update of the most popular tracks around the world.
              </p>
            </div>

          </div>
        </section>
      </div>

      {/* Popular Artists */}
      <section className="mb-12">

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold">
            Popular Artists
          </h2>

          <button className="text-sm font-bold text-gray-400 hover:text-white">
            Show all
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">

          {/* Artist 1 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/bruno.png"
                alt="Bruno Mars"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/bruno-mars"
              className="font-bold truncate hover:underline block"
            >
              Bruno Mars
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>

          {/* Artist 2 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/rose.png"
                alt="Rosé"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/rose"
              className="font-bold truncate hover:underline block"
            >
              Rosé
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>

          {/* Artist 3 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/billie.png"
                alt="Billie Eilish"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/billie-eilish"
              className="font-bold truncate hover:underline block"
            >
              Billie Eilish
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>

          {/* Artist 4 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/sombr.png"
                alt="Sombr"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/sombr"
              className="font-bold truncate hover:underline block"
            >
              Sombr
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>

          {/* Artist 5 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/sza.png"
                alt="Sza"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/sza"
              className="font-bold truncate hover:underline block"
            >
              Sza
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>

          {/* Artist 6 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/drake.png"
                alt="Drake"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/drake"
              className="font-bold truncate hover:underline block"
            >
              Drake
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>


              {/* Artist 7 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/joe.png"
                alt="Cup of Joe"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/cup-of-joe"
              className="font-bold truncate hover:underline block"
            >
              Cup of Joe
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>


              {/* Artist 8 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/rodrigo.png"
                alt="Olivia Rodrigo"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/olivia-rodrigo"
              className="font-bold truncate hover:underline block"
            >
              Olivia Rodrigo
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>


          {/* Artist 9 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/SHEAN.png"
                alt="SHEAN"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/shean"
              className="font-bold truncate hover:underline block"
            >
              SHEAN
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>


              {/* Artist 10 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/f.png"
                alt="fitterkarma"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/fitterkarma"
              className="font-bold truncate hover:underline block"
            >
              fitterkarma
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>


              {/* Artist 11 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/ss.png"
                alt="Silent Sanctuary"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/silent-sanctuary"
              className="font-bold truncate hover:underline block"
            >
              Silent Sanctuary
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>


              {/* Artist 12 */}
          <div className="p-3 rounded-lg hover:bg-[#242424] transition cursor-pointer group">
            <div className="relative mb-3">
              <img
                src="/tj.png"
                alt="Tj Monterde"
                className="w-full aspect-square object-cover rounded-full shadow-lg"
              />

              <button className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                  <path d="M7 4.5v15l12-7.5z" />
                </svg>
              </button>
            </div>

            <Link
              href="/artistprofile/tj-monterde"
              className="font-bold truncate hover:underline block"
            >
              Tj Monterde
            </Link>
            <p className="text-sm text-gray-400 mt-1">Artist</p>
          </div>

        </div>
        
      </section>

    </div>
  );
}
