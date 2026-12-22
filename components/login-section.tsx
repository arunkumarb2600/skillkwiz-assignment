"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, X, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showThankYou, setShowThankYou] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <section className="py-12 md:py-14 bg-[#000c2a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Video / visual */}
          <div className="w-full md:w-1/2 p-6 md:p-8 bg-gradient-to-br from-[#f7fbff] to-[#eef5ff]">
            <div className="h-full flex flex-col">
              <div className="mb-4">
                <p className="text-sm font-semibold tracking-wide text-[#00418d] uppercase">See SkillKwiz in action</p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#0b2f66] mt-2 leading-tight">
                  Smarter assessments.
                  <br />
                  Better hiring decisions.
                </h2>
              </div>

              <div className="relative rounded-xl overflow-hidden shadow-md border border-[#d9e8ff] bg-black aspect-video">
                {!isPlaying ? (
                  <button
                    type="button"
                    className="relative block w-full h-full group"
                    onClick={() => setIsPlaying(true)}
                    aria-label="Play video"
                  >
                    <Image
                      src="/images/aboutpage/about_video.png"
                      alt="SkillKwiz video thumbnail"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
                    <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Play className="w-8 h-8 md:w-10 md:h-10 text-[#00418d] ml-1" fill="currentColor" />
                      </div>
                    </div>
                  </button>
                ) : (
                  <video
                    className="w-full h-full object-cover"
                    controls
                    autoPlay
                    preload="metadata"
                    poster="/images/aboutpage/about_video.png"
                  >
                    <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-white p-3 border border-[#e6eefb]">
                  <div className="text-lg font-bold text-[#00418d]">Secure</div>
                  <div className="text-xs text-gray-600 mt-1">Proctored tests</div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-[#e6eefb]">
                  <div className="text-lg font-bold text-[#00418d]">Verified</div>
                  <div className="text-xs text-gray-600 mt-1">Skill reports</div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-[#e6eefb]">
                  <div className="text-lg font-bold text-[#00418d]">Fast</div>
                  <div className="text-xs text-gray-600 mt-1">Smarter hiring</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Login / Sign up */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-6 md:p-8 flex items-center">
            <div className="w-full">
              <div className="flex items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    mode === "signin" ? "bg-white text-[#00418d]" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  Sign In
                </button>
                <Link
                  href="/signup"
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    mode === "signup" ? "bg-white text-[#00418d]" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  Sign Up
                </Link>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">
                {mode === "signin" ? "Sign in to Skill Kwiz" : "Create your Skill Kwiz account"}
              </h2>
              <p className="text-white/75 text-sm mb-6">
                {mode === "signin"
                  ? "Welcome back. Enter your details to continue."
                  : "Join SkillKwiz to access verified skill assessments."}
              </p>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {mode === "signup" && (
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      required
                    />
                  </div>
                )}
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    required
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    required
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <label className="flex items-center text-white text-sm">
                    <input type="checkbox" className="h-4 w-4 mr-2" />
                    Remember me
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-[#7dd3fc] hover:text-white hover:underline text-sm font-medium"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-[#e03452] transition-colors"
                >
                  {mode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <div className="text-center text-white">
                  <p className="mb-3 text-sm text-white/80">— Or continue with —</p>
                  <div className="flex justify-center space-x-4">
                    <button type="button" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform" aria-label="Google">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21.8 10.2H12.2V13.9H17.7C17.5 15.1 16.8 16.1 15.8 16.8V19.2H18.9C20.7 17.5 21.8 15 21.8 12C21.8 11.4 21.8 10.8 21.8 10.2Z" fill="#4285F4"/>
                        <path d="M12.2 22C14.9 22 17.2 21.1 18.9 19.2L15.8 16.8C14.9 17.4 13.7 17.8 12.2 17.8C9.5 17.8 7.2 16 6.4 13.5H3.2V16C4.9 19.5 8.3 22 12.2 22Z" fill="#34A853"/>
                        <path d="M6.4 13.5C6.2 12.9 6.1 12.2 6.1 11.5C6.1 10.8 6.2 10.1 6.4 9.5V7H3.2C2.5 8.4 2.1 9.9 2.1 11.5C2.1 13.1 2.5 14.6 3.2 16L6.4 13.5Z" fill="#FBBC05"/>
                        <path d="M12.2 5.2C13.7 5.2 15 5.7 16.1 6.7L19 3.8C17.2 2.1 14.9 1 12.2 1C8.3 1 4.9 3.5 3.2 7L6.4 9.5C7.2 7 9.5 5.2 12.2 5.2Z" fill="#EA4335"/>
                      </svg>
                    </button>
                    <button type="button" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform" aria-label="Apple">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.37 12.1c-.01-2.07 1.69-3.07 1.77-3.12-.96-1.41-2.46-1.6-2.99-1.62-1.27-.13-2.48.75-3.12.75-.65 0-1.64-.73-2.7-.71-1.39.02-2.67.81-3.39 2.05-1.45 2.51-.37 6.23 1.04 8.27.69.99 1.5 2.11 2.58 2.07 1.03-.04 1.43-.67 2.68-.67 1.25 0 1.6.67 2.7.65 1.11-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.26 1.13-2.32-.02-.01-2.17-.83-2.2-3.34Z"/>
                        <path d="M14.31 5.96c.57-.69.96-1.66.85-2.62-.82.03-1.82.55-2.41 1.24-.53.61-.99 1.59-.87 2.53.92.07 1.86-.47 2.43-1.15Z"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <p className="text-center text-sm text-white/85">
                  {mode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <Link href="/signup" className="text-[#7dd3fc] hover:underline font-medium">
                        Sign Up
                      </Link>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button type="button" onClick={() => setMode("signin")} className="text-[#7dd3fc] hover:underline font-medium">
                        Sign In
                      </button>
                    </>
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Thank You Popup */}
      {showThankYou && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
          <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-[#0b2f66]">Thank You!</h3>
            <p className="mt-3 text-gray-600">
              {mode === "signin"
                ? "You have signed in successfully. Welcome back to SkillKwiz."
                : "Your sign up was successful. Welcome to SkillKwiz."}
            </p>
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-[#f73e5d] px-8 py-3 font-semibold text-white hover:bg-[#e03452] transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

