"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { createSession } from "../utils/auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!displayName.trim()) {
      setError("Enter a display name.");
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    createSession({
      displayName: displayName.trim(),
      email: email.trim(),
      provider: "email",
    });
    router.push("/home");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-white">
      <button
        type="button"
        onClick={() => router.push("/login")}
        className="absolute left-8 top-6 rounded-full p-2 text-gray-300 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Close sign up"
      >
        <X aria-hidden="true" className="h-6 w-6" />
      </button>

      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Image src="/spotify.png" alt="Spotify" width={40} height={40} className="h-10 w-10" />
        </div>

        <h1 className="mb-8 text-center text-4xl font-bold">Create your account</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="display-name" className="mb-2 block text-sm font-bold">
            Display name
          </label>
          <input
            id="display-name"
            name="displayName"
            value={displayName}
            onChange={(event) => {
              setDisplayName(event.target.value);
              setError("");
            }}
            autoComplete="name"
            required
            className="mb-5 w-full rounded-md border border-gray-500 bg-transparent px-3 py-3 outline-none transition focus:border-white focus:ring-2 focus:ring-white"
          />

          <label htmlFor="signup-email" className="mb-2 block text-sm font-bold">
            Email
          </label>
          <input
            id="signup-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            autoComplete="email"
            required
            aria-invalid={Boolean(error)}
            className="mb-2 w-full rounded-md border border-gray-500 bg-transparent px-3 py-3 outline-none transition focus:border-white focus:ring-2 focus:ring-white"
          />

          <label htmlFor="signup-password" className="mb-2 block text-sm font-bold">
            Password
          </label>
          <input
            id="signup-password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            autoComplete="new-password"
            minLength={6}
            required
            aria-invalid={Boolean(error)}
            className="mb-2 w-full rounded-md border border-gray-500 bg-transparent px-3 py-3 outline-none transition focus:border-white focus:ring-2 focus:ring-white"
          />

          {error && (
            <p className="mb-4 text-sm text-red-500" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-green-500 py-3 font-bold text-black transition hover:bg-green-400"
          >
            Create account
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-white hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
