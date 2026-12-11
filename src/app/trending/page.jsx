import Link from "next/link";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Trending from "../components/Trending";

export default function TrendingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <div className="flex min-h-0 flex-1 gap-2 p-1">
        <Sidebar />

        <main className="min-w-0 flex-1 overflow-auto rounded-lg bg-[#121212] p-6 pb-32 text-white">
          <Link href="/" className="mb-6 inline-block text-sm font-bold text-gray-400 hover:text-white">
            ← Back to home
          </Link>
          <Trending showAll />
        </main>
      </div>
    </div>
  );
}
