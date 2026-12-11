"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { isLoggedIn } from "../utils/auth";

const links = [
  { href: "/premium", label: "Premium" },
  { href: "/support", label: "Support" },
  { href: "/download", label: "Download" },
];

export default function PublicNavbar({ activePage }) {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setLoggedIn(isLoggedIn());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <header className="flex min-h-[56px] items-center justify-between gap-4 bg-black px-5 py-2 text-white max-[700px]:gap-3 max-[700px]:px-4">
      <Link
        href={loggedIn ? "/home" : "/"}
        className="inline-flex min-w-0 shrink-0 items-center gap-2 text-base font-semibold text-white no-underline"
        aria-label="Spotify home"
      >
        <Image
          className="h-10 w-10 object-contain max-[700px]:h-8 max-[700px]:w-8"
          src="/spotify.png"
          alt=""
          width={40}
          height={40}
        />
        <span className="max-[700px]:hidden">Spotify</span>
      </Link>

      <nav className="ml-auto flex items-center gap-5 max-[700px]:gap-3" aria-label="Main navigation">
        {links.map(({ href, label }) => (
          <Link
            href={href}
            key={href}
            className={`whitespace-nowrap text-sm font-semibold no-underline transition-colors hover:text-white max-[700px]:text-xs ${activePage === href ? "text-white" : "text-gray-300"}`}
            aria-current={activePage === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
