"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignUpPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f8fc] pt-28 pb-12 px-6">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-[#00418d] mb-2">Sign Up</h1>
        <p className="text-gray-600 mb-6">
          Create your SkillKwiz account to get started.
        </p>

        {submitted ? (
          <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-green-800">
            Thank you! Your account request has been received.
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                placeholder="Create a password"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-[#f73e5d] text-white py-3 font-semibold hover:bg-[#e03452] transition-colors"
            >
              Create Account
            </button>
          </form>
        )}

        <div className="mt-6 text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/services" className="text-[#00418d] font-medium hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
