import HomeShell from "../components/HomeShell";
import RequireAuth from "../components/RequireAuth";

export default function Home() {
  return (
    <RequireAuth>
      <HomeShell />
    </RequireAuth>
  );
}
