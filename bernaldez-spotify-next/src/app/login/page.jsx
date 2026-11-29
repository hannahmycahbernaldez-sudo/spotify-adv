"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleContinue = () => {
    if (!email.trim()) {
      setError("Enter a valid email.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Enter a valid email.");
      return;
    }

    setError("");
    router.push("/home");
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">

      {/* Spotify Logo */}
      <div className="absolute top-6 left-8">
        <img
          src="/spotify.png"
          alt="Spotify Logo"
          className="w-10 h-10"
        />
      </div>

      <div className="w-full max-w-sm">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-10">
          Welcome back
        </h1>

        {/* Email */}
        <label className="font-bold text-sm block mb-2">
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="Enter your email"
          className={`w-full border rounded-md px-3 py-3 bg-transparent outline-none mb-2 ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-500 focus:border-white"
          }`}
        />

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-sm mb-4">
            {error}
          </p>
        )}

        {/* Continue */}
        <button
          onClick={handleContinue}
          className="w-full bg-green-500 text-black font-bold py-3 rounded-full hover:bg-green-400"
        >
          Continue
        </button>

        {/* OR */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t border-gray-700"></div>
          <span>or</span>
          <div className="flex-1 border-t border-gray-700"></div>
        </div>

        {/* Google */}
        <button className="relative w-full border border-gray-500 rounded-full py-4 mb-3 hover:border-white flex items-center justify-center">
          <img
            src="/google.png"
            alt="Google"
            className="w-6 h-6 absolute left-6"
          />
          <span className="font-bold">Continue with Google</span>
        </button>

        {/* Facebook */}
        <button className="relative w-full border border-gray-500 rounded-full py-4 mb-3 hover:border-white flex items-center justify-center">
          <img
            src="/facebook.png"
            alt="Facebook"
            className="w-6 h-6 absolute left-6"
          />
          <span className="font-bold">Continue with Facebook</span>
        </button>

        {/* Apple */}
        <button className="relative w-full border border-gray-500 rounded-full py-4 hover:border-white flex items-center justify-center">
          <img
            src="/apple.png"
            alt="Apple"
            className="w-6 h-6 absolute left-6"
          />
          <span className="font-bold">Continue with Apple</span>
        </button>

        {/* Sign up */}
        <div className="text-center mt-10 text-gray-400">
          <p>Don't have an account?</p>

          <button className="text-white font-bold mt-3 hover:underline">
            Sign up
          </button>
        </div>

      </div>
    </div>
  );
}
