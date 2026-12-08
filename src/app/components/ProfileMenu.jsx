
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Crown, Headphones, LogIn, LogOut } from "lucide-react";
import { clearSession, isLoggedIn } from "../utils/auth";

const guestProfile = {
  loggedIn: false,
  displayName: "Guest",
  email: "Sign in to manage your account",
  provider: "",
};

function readProfile() {
  if (!isLoggedIn()) return guestProfile;

  const email = window.localStorage.getItem("userEmail") || "";
  const storedName = window.localStorage.getItem("displayName") || "";
  const displayName = storedName || email.split("@")[0] || "Spotify listener";
  const provider = window.localStorage.getItem("loginProvider") || "email";

  return { loggedIn: true, displayName, email, provider };
}

function getInitials(displayName) {
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return initials.toUpperCase() || "S";
}

export default function ProfileMenu() {
  const router = useRouter();
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(guestProfile);

  useEffect(() => {
    const syncProfile = () => setProfile(readProfile());

    syncProfile();
    window.addEventListener("storage", syncProfile);

    return () => window.removeEventListener("storage", syncProfile);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const handleLogout = () => {
    clearSession();
    setOpen(false);
    router.replace("/");
  };

  const initials = getInitials(profile.displayName);

  const providerLabel = profile.provider
    ? `${profile.provider[0].toUpperCase()}${profile.provider.slice(1)} account`
    : "Spotify account";

  return (
    <div ref={menuRef} className="relative z-30 shrink-0">
      <button
        type="button"
        onClick={() => {
          if (!profile.loggedIn) {
            router.push("/login");
            return;
          }

          setOpen((isOpen) => !isOpen);
        }}
        className="flex max-w-[35vw] items-center gap-2 rounded-full bg-[#242424] p-1 pl-3 text-white transition hover:bg-[#333333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Open profile menu"
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-green-400 to-green-700 text-sm font-extrabold text-black">
          {initials}
        </span>

        <span className="min-w-0 truncate whitespace-nowrap text-sm font-bold">
          {profile.displayName}
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-3 w-72 rounded-xl bg-[#242424] p-3 text-white shadow-2xl ring-1 ring-white/10"
          role="menu"
          aria-label="Profile menu"
        >
          <div className="flex items-center gap-3 px-2 py-2">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-green-400 to-green-700 font-extrabold text-black">
              {initials}
            </span>

            <div className="min-w-0">
              <p className="truncate font-bold">{profile.displayName}</p>
              <p className="truncate text-xs text-gray-400">
                {profile.email || providerLabel}
              </p>
            </div>
          </div>

          <div className="my-2 border-t border-gray-700" />

          <Link
            href="/premium"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-gray-200 hover:bg-[#333333]"
            role="menuitem"
          >
            <Crown aria-hidden="true" className="h-4 w-4" />
            Premium plan
          </Link>

          <Link
            href="/support"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-gray-200 hover:bg-[#333333]"
            role="menuitem"
          >
            <Headphones aria-hidden="true" className="h-4 w-4" />
            Help &amp; support
          </Link>

          <div className="my-2 border-t border-gray-700" />

          {profile.loggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-red-300 hover:bg-red-950/40 hover:text-red-200"
              role="menuitem"
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Log out
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-gray-200 hover:bg-[#333333]"
              role="menuitem"
            >
              <LogIn aria-hidden="true" className="h-4 w-4" />
              Log in
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
