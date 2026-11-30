"use client";

import { Globe2 } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="hidden h-full w-96 shrink-0 flex-col rounded-lg bg-[#121212] p-4 text-white lg:flex">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-lg font-bold">Your Library</p>

        <button
          type="button"
          className="flex items-center gap-2 rounded-full bg-gray-800 px-4 py-2 hover:bg-gray-700"
        >
          <span className="text-xl">+</span>
          <span className="font-bold">Create</span>
        </button>
      </div>

      <div className="mb-5 rounded-lg bg-[#242424] p-5">
        <p className="mb-2 font-bold">Create your first playlist</p>
        <p className="mb-4 text-sm">It&apos;s easy, we&apos;ll help you</p>
        <button
          type="button"
          className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:scale-105"
        >
          Create playlist
        </button>
      </div>

      <div className="rounded-lg bg-[#242424] p-5">
        <p className="mb-2 font-bold">Let&apos;s find some podcasts to follow</p>
        <p className="mb-4 text-sm">We&apos;ll keep you updated on new episodes</p>
        <button
          type="button"
          className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:scale-105"
        >
          Browse podcasts
        </button>
      </div>

      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-3 pt-8 text-xs text-gray-400">
        <span>Legal</span>
        <span>Safety &amp; Privacy Center</span>
        <span>Privacy Policy</span>
        <span>Cookies</span>
        <span>About Ads</span>
        <span>Accessibility</span>
      </div>

      <button
        type="button"
        className="mt-6 flex w-fit items-center gap-2 rounded-full border border-gray-500 px-4 py-2 text-sm font-bold hover:border-white"
      >
        <Globe2 aria-hidden="true" className="h-4 w-4" />
        English
      </button>
    </aside>
  );
}
