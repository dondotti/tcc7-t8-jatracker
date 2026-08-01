"use client";

import Link from "next/link";
import Navbar from "./Navbar";
import WalletConnect from "./WalletConnect";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070B17] text-white">

      <Navbar />

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-8 py-24">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div>

            <span className="inline-block bg-purple-600/20 text-purple-400 px-4 py-2 rounded-full text-sm mb-8">
              Web3 Powered Career Tracker
            </span>

            <h1 className="text-6xl font-black leading-tight">

              Track Every

              <br />

              <span className="text-purple-500">
                Web3 Job
              </span>

              <br />

              Application

            </h1>

            <p className="text-slate-400 text-xl mt-8 leading-9 max-w-xl">
              Manage your blockchain career in one place.
              Track applications, interviews, offers,
              resumes and portfolios while connecting
              securely with your crypto wallet.
            </p>

            <div className="flex gap-5 mt-10">

              <WalletConnect />

              <Link
                href="/dashboard"
                className="border border-slate-700 hover:border-purple-500 px-7 py-3 rounded-lg transition"
              >
                Explore Dashboard
              </Link>

            </div>

            <div className="flex flex-wrap gap-3 mt-12">

              {[
                "Ethereum",
                "Base",
                "Polygon",
                "Arbitrum",
                "Optimism",
                "Solana",
              ].map((chain) => (

                <span
                  key={chain}
                  className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-full text-sm text-slate-300"
                >
                  {chain}
                </span>

              ))}

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

              <div className="flex justify-between items-center">

                <h2 className="text-2xl font-bold">
                  Dashboard Preview
                </h2>

                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  Live
                </span>

              </div>

              <div className="grid grid-cols-2 gap-5 mt-8">

                <div className="bg-[#111827] rounded-xl p-5">
                  <p className="text-slate-400">
                    Applications
                  </p>

                  <h3 className="text-4xl font-bold mt-3 text-purple-400">
                    37
                  </h3>
                </div>

                <div className="bg-[#111827] rounded-xl p-5">
                  <p className="text-slate-400">
                    Interviews
                  </p>

                  <h3 className="text-4xl font-bold mt-3 text-yellow-400">
                    12
                  </h3>
                </div>

                <div className="bg-[#111827] rounded-xl p-5">
                  <p className="text-slate-400">
                    Offers
                  </p>

                  <h3 className="text-4xl font-bold mt-3 text-green-400">
                    3
                  </h3>
                </div>

                <div className="bg-[#111827] rounded-xl p-5">
                  <p className="text-slate-400">
                    Rejected
                  </p>

                  <h3 className="text-4xl font-bold mt-3 text-red-400">
                    14
                  </h3>
                </div>

              </div>

              <div className="mt-8 bg-[#111827] rounded-xl p-5">

                <div className="flex justify-between mb-4">
                  <span>Smart Contract Engineer</span>
                  <span className="text-yellow-400">
                    Interview
                  </span>
                </div>

                <div className="w-full bg-slate-800 rounded-full h-3">

                  <div className="bg-purple-500 h-3 rounded-full w-3/4"></div>

                </div>

                <p className="text-slate-400 mt-3 text-sm">
                  Progress: Technical Interview Completed
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}