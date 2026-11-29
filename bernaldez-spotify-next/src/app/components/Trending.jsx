
"use client";

import { useRouter } from "next/navigation";
import { requireLogin } from "../utils/auth";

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
          <p className="text-gray-400 text-sm mt-1">The Ridleys</p>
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
          <p className="text-gray-400 text-sm mt-1">Arthur Nery</p>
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
          <p className="text-gray-400 text-sm mt-1">Taylor Swift</p>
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
          <p className="text-gray-400 text-sm mt-1">Ariana Grande</p>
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
          <p className="text-gray-400 text-sm mt-1">SHEAN</p>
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
          <p className="text-gray-400 text-sm mt-1">Jin DC</p>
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
          <p className="text-gray-400 text-sm mt-1">Olivia Rodrigo</p>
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
          <p className="text-gray-400 text-sm mt-1">Ashe</p>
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
          <p className="text-gray-400 text-sm mt-1">fitterkarma</p>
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
          <p className="text-gray-400 text-sm mt-1">Cup of Joe</p>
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
          <p className="text-gray-400 text-sm mt-1">Calein</p>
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
          <p className="text-gray-400 text-sm mt-1">TJ Monterde</p>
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
          <p className="text-gray-400 text-sm mt-1">GEHLEE</p>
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
          <p className="text-gray-400 text-sm mt-1">JENNIE</p>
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
          <p className="text-gray-400 text-sm mt-1">BLACKPINK</p>
        </div>

      </div>
    </div>
  );
}
