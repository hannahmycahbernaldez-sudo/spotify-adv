
"use client";

export default function Sidebar() {
  return (
    <div className="bg-[#121212] text-white w-97.5 h-full rounded-lg p-4 flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="font-bold text-lg">Your Library</p>

        <button className="bg-gray-800 hover:bg-gray-700 rounded-full px-4 py-2 flex items-center gap-2">
          <span className="text-xl">+</span>
          <span className="font-bold">Create</span>
        </button>
      </div>

      {/* Playlist card */}
      <div className="bg-[#242424] rounded-lg p-5 mb-5">

        <p className="font-bold mb-2">
          Create your first playlist
        </p>

        <p className="text-sm mb-4">
          It's easy, we'll help you
        </p>

        <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-bold hover:scale-105">
          Create playlist
        </button>

      </div>

      {/* Podcast card */}
      <div className="bg-[#242424] rounded-lg p-5">

        <p className="font-bold mb-2">
          Let's find some podcasts to follow
        </p>

        <p className="text-sm mb-4">
          We'll keep you updated on new episodes
        </p>

        <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-bold hover:scale-105">
          Browse podcasts
        </button>

      </div>

      {/* Footer links */}
      <div className="text-xs text-gray-400 mt-auto pt-8 flex flex-wrap gap-x-4 gap-y-3">
        <span>Legal</span>
        <span>Safety & Privacy Center</span>
        <span>Privacy Policy</span>
        <span>Cookies</span>
        <span>About Ads</span>
        <span>Accessibility</span>
      </div>

      {/* Language */}
      <button className="border border-gray-500 rounded-full px-4 py-2 mt-6 w-fit text-sm font-bold hover:border-white">
        🌐 English
      </button>

    </div>
  );
}
