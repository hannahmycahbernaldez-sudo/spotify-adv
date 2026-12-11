"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Crown } from "lucide-react";
import PublicNavbar from "../components/PublicNavbar";
import { isLoggedIn, isPremiumMember, joinPremium } from "../utils/auth";

export default function PremiumPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [joinedPremium, setJoinedPremium] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const currentUserIsLoggedIn = isLoggedIn();

      setLoggedIn(currentUserIsLoggedIn);
      setJoinedPremium(currentUserIsLoggedIn && isPremiumMember());
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleJoinPremium = () => {
    joinPremium();
    setJoinedPremium(true);
  };

  return (
    <main className="min-h-screen bg-[#121212] text-white">
      <PublicNavbar activePage="/premium" />

      <div className="mx-auto w-[calc(100%-36px)] max-w-[720px] py-[60px] max-[600px]:py-[42px]">
        <section className="mb-7 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#1ed760]">Premium</p>
          <h1 className="m-0 text-[clamp(30px,5vw,42px)] font-semibold leading-tight tracking-[-0.04em]">Enjoy music your way.</h1>
          <p className="mt-2.5 text-[15px] text-[#b3b3b3]">Upgrade for more control over your listening.</p>
        </section>

        <section
          className="mb-4 flex items-center justify-between gap-4 rounded-lg bg-[#242424] px-5 py-[17px]"
          aria-label="Your current plan"
        >
          <span className="text-[13px] text-[#b3b3b3]">Your current plan</span>
          <strong className="text-[15px]">{joinedPremium ? "Premium Plus" : "Spotify Free"}</strong>
        </section>

        <section
          className="flex items-start gap-5 rounded-[10px] border border-white/10 bg-[#5c2c99] p-[26px] max-[600px]:gap-3.5 max-[600px]:px-4 max-[600px]:py-5"
          aria-labelledby="premium-title"
        >
          <div className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-xl bg-black/25 max-[600px]:h-10 max-[600px]:w-10">
            <Crown className="h-[25px] w-[25px] max-[600px]:h-5 max-[600px]:w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#1ed760]">More music, fewer limits</p>
            <h2 className="m-0 text-[25px] font-semibold leading-tight max-[600px]:text-[21px]" id="premium-title">Premium Plus</h2>
            <p className="my-2 mb-3.5 text-[14px] leading-[1.5] text-[#f0eafa]">
              Listen without ads, download music, and play any song on demand.
            </p>
            <ul className="mb-[18px] grid gap-[7px] pl-[18px] text-[13px] text-white">
              <li>Ad-free listening</li>
              <li>Offline downloads</li>
              <li>Play songs in any order</li>
            </ul>
            {loggedIn ? (
              <button
                type="button"
                onClick={handleJoinPremium}
                disabled={joinedPremium}
                className="inline-flex items-center gap-2 rounded-full bg-white px-[17px] py-[11px] text-[13px] font-semibold text-[#121212] transition-[background,transform] duration-150 hover:-translate-y-px hover:bg-[#e7e7e7] disabled:cursor-default disabled:hover:translate-y-0 motion-reduce:transition-none"
              >
                {joinedPremium ? "Joined Premium" : "Join Premium"}
                {!joinedPremium && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-white px-[17px] py-[11px] text-[13px] font-semibold text-[#121212] no-underline transition-[background,transform] duration-150 hover:-translate-y-px hover:bg-[#e7e7e7] motion-reduce:transition-none"
              >
                Join Premium<ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
