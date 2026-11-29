import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Trending from "./Trending";
import PopularArtists from "./PopularArtists";

export default function HomeShell() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <div className="flex min-h-0 flex-1 gap-2 p-1">
        <Sidebar />

        <main className="min-w-0 flex-1 overflow-auto rounded-lg bg-[#121212] p-6 text-white">
          <Trending />
          <PopularArtists />
        </main>
      </div>
    </div>
  );
}
