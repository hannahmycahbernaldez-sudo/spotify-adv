"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Music2, Search, UserRound } from "lucide-react";
import { allArtists } from "../artistprofile/artistData";
import { isLoggedIn } from "../utils/auth";

function normalizeSearch(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function editDistance(left, right) {
  const previousRow = Array.from({ length: right.length + 1 }, (_, index) => index);

  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    const currentRow = [leftIndex];

    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      const insertion = currentRow[rightIndex - 1] + 1;
      const deletion = previousRow[rightIndex] + 1;
      const substitution =
        previousRow[rightIndex - 1] +
        (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1);

      currentRow.push(Math.min(insertion, deletion, substitution));
    }

    previousRow.splice(0, previousRow.length, ...currentRow);
  }

  return previousRow[right.length];
}

function scoreSearchMatch(query, text) {
  const normalizedQuery = normalizeSearch(query);
  const normalizedText = normalizeSearch(text);

  if (!normalizedQuery || !normalizedText) return 0;
  if (normalizedText === normalizedQuery) return 1000;
  if (normalizedText.startsWith(normalizedQuery)) return 900;
  if (normalizedText.includes(normalizedQuery)) return 800;

  const similarity =
    1 -
    editDistance(normalizedQuery, normalizedText) /
      Math.max(normalizedQuery.length, normalizedText.length);

  return similarity >= 0.72 ? Math.round(similarity * 500) : 0;
}

function searchCatalog(query) {
  const results = [];

  allArtists.forEach((artist) => {
    const artistScore = Math.max(
      scoreSearchMatch(query, artist.name),
      scoreSearchMatch(query, artist.slug),
    );

    if (artistScore > 0) {
      results.push({
        type: "artist",
        title: artist.name,
        subtitle: "Artist",
        image: artist.image,
        artist,
        score: artistScore + 50,
      });
    }

    artist.popularSongs.forEach((song) => {
      const songScore = scoreSearchMatch(query, song.title);
      const combinedScore = Math.max(songScore, artistScore - 50);

      if (combinedScore > 0) {
        results.push({
          type: "song",
          title: song.title,
          subtitle: `Song · ${artist.name}`,
          image: song.image,
          artist,
          song,
          score: combinedScore,
        });
      }
    });
  });

  return results
    .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title))
    .slice(0, 8);
}

export default function MusicSearch() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const searchResults = useMemo(() => searchCatalog(searchQuery), [searchQuery]);

  function goToResult(result) {
    if (!isLoggedIn()) {
      router.push("/login");
      setSearchQuery("");
      return;
    }

    router.push(`/artistprofile/${result.artist.slug}`);
    setSearchQuery("");
  }

  function handleSearchSubmit(event) {
    event.preventDefault();

    const firstResult = searchResults[0];
    if (firstResult) {
      goToResult(firstResult);
      return;
    }

    if (searchQuery.trim()) {
      router.push(`/artists?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  }

  return (
    <div className="relative min-w-0 flex-1">
      <form
        onSubmit={handleSearchSubmit}
        role="search"
        className="flex h-12 min-w-0 w-full max-w-xl items-center rounded-full bg-[#1f1f1f] px-4 text-white ring-1 ring-transparent transition focus-within:ring-white/30 hover:bg-[#2a2a2a]"
      >
        <Search
          aria-hidden="true"
          className="mr-3 h-5 w-5 shrink-0 text-gray-400"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="What do you want to play?"
          aria-label="Search songs and artists"
          className="min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
      </form>

      {searchQuery.trim() && (
        <div className="absolute left-0 right-0 top-14 z-40 overflow-hidden rounded-xl bg-[#242424] p-2 shadow-2xl ring-1 ring-white/10">
          {searchResults.length > 0 ? (
            <div role="listbox" aria-label="Search results">
              {searchResults.map((result) => (
                <button
                  key={`${result.type}-${result.artist.slug}-${result.title}`}
                  type="button"
                  onClick={() => goToResult(result)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition hover:bg-[#333333] focus-visible:bg-[#333333] focus-visible:outline-none"
                >
                  <Image
                    src={result.image}
                    alt=""
                    width={40}
                    height={40}
                    unoptimized={result.image.startsWith("http")}
                    className={`h-10 w-10 shrink-0 object-cover ${result.type === "artist" ? "rounded-full" : "rounded-md"}`}
                  />
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 truncate text-sm font-semibold text-white">
                      {result.type === "artist" ? (
                        <UserRound
                          className="h-4 w-4 shrink-0 text-gray-400"
                          aria-hidden="true"
                        />
                      ) : (
                        <Music2
                          className="h-4 w-4 shrink-0 text-gray-400"
                          aria-hidden="true"
                        />
                      )}
                      <span className="truncate">{result.title}</span>
                    </span>
                    <span className="block truncate pl-6 text-xs text-gray-400">
                      {result.subtitle}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="px-3 py-3 text-sm text-gray-400" role="status">
              No songs or artists found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
