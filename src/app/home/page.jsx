import HomeContent from "../components/HomeContent";
import RequireAuth from "../components/RequireAuth";

export default function Home() {
  return (
    <RequireAuth>
      <main className="min-h-screen bg-black p-6 text-white">
        <HomeContent />
      </main>
    </RequireAuth>
  );
}
