"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "../utils/auth";

export default function RequireAuth({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (!isLoggedIn()) {
        router.replace("/login");
        return;
      }

      setAuthorized(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [router]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-sm text-gray-400">
        Checking your session...
      </div>
    );
  }

  return children;
}
