"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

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

    setError("");
    setDisplayName("");
    setEmail("");
    setPassword("");
    setSuccessMessage("Your account was created successfully.");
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

        <h1 className="mb-8 text-center text-3xl font-semibold leading-tight sm:text-4xl">Create your account</h1>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="display-name" className="mb-2 block text-sm font-semibold">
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

          <label htmlFor="signup-email" className="mb-2 block text-sm font-semibold">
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

          <label htmlFor="signup-password" className="mb-2 block text-sm font-semibold">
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
            className="w-full rounded-full bg-green-500 py-3 font-semibold text-black transition hover:bg-green-400"
          >
            Create account
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-white hover:underline">
            Log in
          </Link>
        </p>
      </div>

      {successMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signup-success-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#242424] p-6 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-black">
              <Check aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 id="signup-success-title" className="text-xl font-semibold">
              Account created successfully!
            </h2>
            <p className="mt-2 text-sm text-gray-400">You can now log in to your account.</p>
            <button
              type="button"
              onClick={() => setSuccessMessage("")}
              className="mt-5 rounded-full bg-white px-6 py-2 font-semibold text-black transition hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
