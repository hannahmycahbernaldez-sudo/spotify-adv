import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Trending from "./Trending";
import PopularArtists from "./PopularArtists";

export default function HomeShell() {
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
