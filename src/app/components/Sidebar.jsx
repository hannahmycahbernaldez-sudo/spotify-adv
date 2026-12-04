
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2 } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const isArtistProfile = pathname.startsWith("/artistprofile/");

  return (
    <aside className="hidden h-full w-[315px] shrink-0 flex-col rounded-lg bg-[#121212] p-4 text-white lg:flex">
      <div className="mb-10 flex items-center justify-between">
        <p className="text-lg font-bold">Your Library</p>

        {isArtistProfile ? (
          <button
            type="button"
            aria-label="Create a playlist"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#242424] text-2xl text-gray-300 hover:bg-[#333333] hover:text-white"
          >
            <span aria-hidden="true">+</span>
          </button>
        ) : (
          <Link
            href="/login"
            aria-label="Create a playlist"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#242424] text-2xl text-gray-300 hover:bg-[#333333] hover:text-white"
          >
            <span aria-hidden="true">+</span>
          </Link>
        )}
      </div>

      <div className="mb-6 rounded-lg bg-[#242424] p-5">
        <p className="mb-2 font-bold">Create your first playlist</p>
        <p className="mb-4 text-sm">It&apos;s easy, we&apos;ll help you</p>

        {isArtistProfile ? (
          <button
            type="button"
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:scale-105"
          >
            Create playlist
          </button>
        ) : (
          <Link
            href="/login"
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:scale-105"
          >
            Create playlist
          </Link>
        )}
      </div>

      <div className="rounded-lg bg-[#242424] p-5">
        <p className="mb-2 font-bold">
          Let&apos;s find some podcasts to follow
        </p>
        <p className="mb-4 text-sm">
          We&apos;ll keep you updated on new episodes
        </p>

        {isArtistProfile ? (
          <button
            type="button"
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:scale-105"
          >
            Browse podcasts
          </button>
        ) : (
          <Link
            href="/login"
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black hover:scale-105"
          >
            Browse podcasts
          </Link>
        )}
      </div>

      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-8 text-xs leading-5 text-gray-400">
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
