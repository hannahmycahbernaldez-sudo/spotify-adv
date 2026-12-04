import Link from "next/link";
import FeaturedCharts from "../components/FeaturedCharts";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function ChartsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <div className="flex min-h-0 flex-1 gap-2 p-1">
        <Sidebar />

        <main className="min-w-0 flex-1 overflow-auto rounded-lg bg-[#121212] p-6 text-white">
          <Link
            href="/home"
            className="text-sm font-bold text-gray-400 hover:text-white"
          >
            ← Back to home
          </Link>

          <div className="mb-8 mt-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#1ed760]">
              Charts
            </p>
            <h1 className="text-4xl font-extrabold">Featured Charts</h1>
            <p className="mt-2 text-gray-400">
              Keep up with the tracks listeners are playing the most.
            </p>
          </div>

          <FeaturedCharts />
        </main>
      </div>
    </div>
  );
}
