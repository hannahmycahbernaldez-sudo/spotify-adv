"use client";

import { useRouter } from "next/navigation";
import { requireLogin } from "../utils/auth";
import Link from "next/link";

export default function Trending() {
  const router = useRouter();

  function handleSongClick(songName) {
    if (!requireLogin(router)) return;

    // Continue if logged in
    console.log("Selected song:", songName);
  }

  return (
    <div className="text-white">
      {/* Section title */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold">Trending songs</h1>

        <button className="text-sm font-bold text-gray-400 hover:text-white">
          Show all
        </button>
      </div>

      {/* Song cards */}
      <div className="grid grid-cols-5 gap-5">
        {/* Song 1 */}
        <div
          onClick={() => handleSongClick("KYGM")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/kgym.png"
              alt="The Ridleys album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("KYGM");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">KYGM</p>
          <Link
            href="/artistprofile/the-ridleys"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            The Ridleys
          </Link>
        </div>

        {/* Song 2 */}
        <div
          onClick={() => handleSongClick("Isa lang")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/isalang.png"
              alt="Arthur Nery album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Isa lang");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Isa lang</p>
          <Link
            href="/artistprofile/arthur-nery"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Arthur Nery
          </Link>
        </div>

        {/* Song 3 */}
        <div
          onClick={() => handleSongClick("Lover")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/lover.png"
              alt="Taylor Swift album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Lover");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Lover</p>
          <Link
            href="/artistprofile/taylor-swift"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Taylor Swift
          </Link>
        </div>

        {/* Song 4 */}
        <div
          onClick={() => handleSongClick("Hate that I made you love me")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/hate.png"
              alt="Ariana Grande album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Hate that I made you love me");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Hate that I made you love me</p>
          <Link
            href="/artistprofile/ariana-grande"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Ariana Grande
          </Link>
        </div>

        {/* Song 5 */}
        <div
          onClick={() => handleSongClick("Ako ang bagyo")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/bagyo.png"
              alt="SHEAN album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Ako ang bagyo");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Ako ang bagyo</p>
          <Link
            href="/artistprofile/shean"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            SHEAN
          </Link>
        </div>

        {/* Song 6 */}
        <div
          onClick={() => handleSongClick("Totoong tayo")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/tayo.png"
              alt="Jin DC album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Totoong tayo");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Totoong tayo</p>
          <Link
            href="/artistprofile/jin-dc"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Jin DC
          </Link>
        </div>

        {/* Song 7 */}
        <div
          onClick={() => handleSongClick("The Cure")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/cure.png"
              alt="Olivia Rodrigo album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("The Cure");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">The Cure</p>
          <Link
            href="/artistprofile/olivia-rodrigo"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Olivia Rodrigo
          </Link>
        </div>

        {/* Song 8 */}
        <div
          onClick={() => handleSongClick("Stop The Wedding!")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/wedding.png"
              alt="Ashe album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Stop The Wedding!");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Stop The Wedding!</p>
          <Link
            href="/artistprofile/ashe"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Ashe
          </Link>
        </div>

        {/* Song 9 */}
        <div
          onClick={() => handleSongClick("Kalapastangan")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/kalapastangan.png"
              alt="fitterkarma album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Kalapastangan");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Kalapastangan</p>
          <Link
            href="/artistprofile/fitterkarma"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            fitterkarma
          </Link>
        </div>

        {/* Song 10 */}
        <div
          onClick={() => handleSongClick("Multo")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/multo.png"
              alt="Cup of Joe album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Multo");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Multo</p>
          <Link
            href="/artistprofile/cup-of-joe"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Cup of Joe
          </Link>
        </div>

        {/* Song 11 */}
        <div
          onClick={() => handleSongClick("Umaasa")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/Umaasa.png"
              alt="Calein album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Umaasa");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Umaasa</p>
          <Link
            href="/artistprofile/calein"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            Calein
          </Link>
        </div>

        {/* Song 12 */}
        <div
          onClick={() => handleSongClick("Palagi")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/palagi.png"
              alt="TJ Monterde album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Palagi");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Palagi</p>
          <Link
            href="/artistprofile/tj-monterde"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            TJ Monterde
          </Link>
        </div>

        {/* Song 13 */}
        <div
          onClick={() => handleSongClick("Closer")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/closer.png"
              alt="Gehlee album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Closer");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Closer</p>
          <Link
            href="/artistprofile/gehlee"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            GEHLEE
          </Link>
        </div>

        {/* Song 14 */}
        <div
          onClick={() => handleSongClick("Like Jennie")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/jenniee.png"
              alt="Jennie album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Like Jennie");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Like Jennie</p>
          <Link
            href="/artistprofile/jennie"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            JENNIE
          </Link>
        </div>

        {/* Song 15 */}
        <div
          onClick={() => handleSongClick("Jump")}
          className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer group"
        >
          <div className="relative mb-3">
            <img
              src="/jump.png"
              alt="BLACKPINK album cover"
              className="w-full aspect-square object-cover rounded-md"
            />

            {/* Play Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSongClick("Jump");
              }}
              className="absolute bottom-2 right-2 bg-[#1ed760] text-black w-11 h-11 rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:scale-105 transition"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-1">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>
          <p className="font-bold">Jump</p>
          <Link
            href="/artistprofile/blackpink"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-400 text-sm mt-1 hover:text-white hover:underline block"
          >
            BLACKPINK
          </Link>
        </div>
      </div>
    </div>
  );
}
