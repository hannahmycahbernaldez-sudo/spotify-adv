"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-white">
      <button
        type="button"
        onClick={() => router.push("/login")}
        className="absolute left-8 top-6 rounded-full p-2 text-gray-300 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Close password recovery"
      >
        <X aria-hidden="true" className="h-6 w-6" />
      </button>

      <div className="w-full max-w-sm">
        {submitted ? (
          <>
            <h1 className="mb-4 text-center text-3xl font-semibold leading-tight sm:text-4xl">Check your inbox</h1>
            <p className="text-center leading-6 text-gray-400">
              If an account exists for {email.trim()}, you&apos;ll receive a link to reset
              your password.
            </p>
            <Link
              href="/login"
              className="mt-8 block w-full rounded-full bg-green-500 py-3 text-center font-semibold text-black hover:bg-green-400"
            >
              Return to login
            </Link>
          </>
        ) : (
          <>
            <h1 className="mb-3 text-center text-3xl font-semibold leading-tight sm:text-4xl">Reset your password</h1>
            <p className="mb-8 text-center text-sm leading-5 text-gray-400">
              Enter the email address connected to your account and we&apos;ll send you a
              reset link.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="recovery-email" className="mb-2 block text-sm font-semibold">
                Email
              </label>
              <input
                id="recovery-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                autoComplete="email"
                required
                autoFocus
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "recovery-error" : undefined}
                className={`mb-2 w-full rounded-md border bg-transparent px-3 py-3 outline-none transition focus:ring-2 focus:ring-white ${
                  error
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-500 focus:border-white"
                }`}
              />

              {error && (
                <p id="recovery-error" className="mb-4 text-sm text-red-500" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-green-500 py-3 font-semibold text-black hover:bg-green-400"
              >
                Send reset link
              </button>
            </form>

            <Link href="/login" className="mt-8 block text-center font-semibold hover:underline">
              Back to login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
