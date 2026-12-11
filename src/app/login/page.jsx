"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, X } from "lucide-react";
import { createSession, isLoggedIn } from "../utils/auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socialProviders = [
  { name: "Google", key: "google", icon: "/google.png" },
  { name: "Facebook", key: "facebook", icon: "/facebook.png" },
  { name: "Apple", key: "apple", icon: "/apple.png" },
];

export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isLoggedIn()) {
      router.replace("/home");
    }
  }, [router]);

  const handleContinue = (event) => {
    event.preventDefault();

    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email.");
      return;
    }

    setError("");
    setStep("password");
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (password.length < 6) {
      setError("Your password must be at least 6 characters.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    createSession({
      email: email.trim(),
      provider: "email",
    });
    router.push("/home");
  };

  const handleSocialLogin = (provider) => {
    setError("");
    setIsSubmitting(true);
    createSession({ provider });
    router.push("/home");
  };

  const handleBackToEmail = () => {
    setStep("email");
    setPassword("");
    setError("");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-white">
      <Link
        href="/"
        className="absolute left-8 top-6 rounded-full p-2 text-gray-300 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Close login"
      >
        <X aria-hidden="true" className="h-6 w-6" />
      </Link>

      <div className="absolute right-8 top-6">
        <Image
          src="/spotify.png"
          alt="Spotify Logo"
          width={40}
          height={40}
          priority
        />
      </div>

      <div className="w-full max-w-sm">
        <h1 className="mb-3 text-center text-3xl font-semibold leading-tight sm:text-4xl">
          {step === "email" ? "Welcome Back" : "Enter your password"}
        </h1>

        {step === "email" ? (
          <p className="mb-8 text-center text-sm text-gray-400">
            Log in to continue listening.
          </p>
        ) : (
          <div className="mb-8 flex items-center justify-between rounded-md bg-[#242424] px-4 py-3 text-sm">
            <span className="truncate text-gray-200">{email}</span>
            <button
              type="button"
              onClick={handleBackToEmail}
              className="ml-4 shrink-0 font-semibold text-white hover:underline"
            >
              Change
            </button>
          </div>
        )}

        <form
          onSubmit={step === "email" ? handleContinue : handlePasswordSubmit}
          noValidate
        >
          {step === "email" ? (
            <>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                placeholder="Enter your email"
                autoComplete="email"
                required
                autoFocus
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "login-error" : undefined}
                className={`mb-2 w-full rounded-md border bg-transparent px-3 py-3 outline-none transition focus:ring-2 focus:ring-white ${
                  error
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-500 focus:border-white"
                }`}
              />
            </>
          ) : (
            <>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  autoComplete="current-password"
                  required
                  minLength={6}
                  autoFocus
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "login-error" : undefined}
                  className={`mb-2 w-full rounded-md border bg-transparent px-3 py-3 pr-12 outline-none transition focus:ring-2 focus:ring-white ${
                    error
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-500 focus:border-white"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="h-5 w-5" />
                  ) : (
                    <Eye aria-hidden="true" className="h-5 w-5" />
                  )}
                </button>
              </div>
            </>
          )}

          {error && (
            <p
              id="login-error"
              className="mb-4 text-sm text-red-500"
              role="alert"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-green-500 py-3 font-semibold text-black transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? "Signing in..."
              : step === "email"
                ? "Continue"
                : "Log in"}
          </button>
        </form>

        {step === "password" && (
          <Link
            href="/forgot-password"
            className="mt-5 block text-center text-sm font-semibold text-white hover:underline"
          >
            Forgot your password?
          </Link>
        )}

        {step === "email" && (
          <>
            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 border-t border-gray-700" />
              <span>or</span>
              <div className="flex-1 border-t border-gray-700" />
            </div>

            <div className="space-y-3">
              {socialProviders.map((provider) => (
                <button
                  key={provider.key}
                  type="button"
                  onClick={() => handleSocialLogin(provider.key)}
                  disabled={isSubmitting}
                  className="relative flex w-full items-center justify-center rounded-full border border-gray-500 py-4 transition hover:border-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Image
                    src={provider.icon}
                    alt={`${provider.name} logo`}
                    width={24}
                    height={24}
                    className="absolute left-6 h-6 w-6"
                  />
                  <span className="font-semibold">
                    Continue with {provider.name}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        <p className="mt-8 text-center text-xs leading-5 text-gray-500">
          By continuing, you agree to Spotify&apos;s{" "}
          <a
            href="https://www.spotify.com/legal/end-user-agreement/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 underline hover:text-white"
          >
            Terms of Use
          </a>{" "}
          and{" "}
          <a
            href="https://www.spotify.com/legal/privacy-policy/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-300 underline hover:text-white"
          >
            Privacy Policy
          </a>
          .
        </p>

        <div className="mt-8 text-center text-gray-400">
          <p>Don&apos;t have an account?</p>
          <Link
            href="/signup"
            className="mt-3 inline-block font-semibold text-white hover:underline"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
