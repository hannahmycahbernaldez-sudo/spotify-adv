import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Trending from "./components/Trending";
import PopularArtists from "./components/PopularArtists";

export default function Home() {
  return (
    <div className="flex h-screen min-h-[560px] flex-col bg-black">
      <Navbar />

      <div className="flex min-h-0 flex-1 gap-2 p-2 pt-0">
        <Sidebar />

        <main className="min-w-0 flex-1 overflow-y-auto rounded-lg bg-[#121212] px-10 py-6 text-white">
          <Trending />
          <PopularArtists />
        </main>
      </div>
    </div>
  );
}
