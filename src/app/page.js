import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Trending from "./components/Trending";
import PopularArtists from "./components/PopularArtists";

export default function Home() {
  
  return (
    <div className="bg-black min-h-screen flex flex-col">

      <Navbar />

      <div className="flex gap-2 p-1 flex-1">

        <Sidebar />

        <div className="bg-[#121212] rounded-lg flex-1 text-white p-6">

          <Trending />

          <PopularArtists />

        </div>

      </div>

    </div>
  );
}
