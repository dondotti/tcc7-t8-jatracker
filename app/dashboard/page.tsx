"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";
import { applications } from "@/lib/applications";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DashboardPage() {
  const stats = {
    total: applications.length,

    applied: applications.filter(
      (job) => job.status === "Applied"
    ).length,

    interview: applications.filter(
      (job) => job.status === "Interview"
    ).length,

    offer: applications.filter(
      (job) => job.status === "Offer"
    ).length,

    rejected: applications.filter(
      (job) => job.status === "Rejected"
    ).length,
  };

  const chartData = {
    labels: ["Applied", "Interview", "Offer", "Rejected"],

    datasets: [
      {
        data: [
          stats.applied,
          stats.interview,
          stats.offer,
          stats.rejected,
        ],

        backgroundColor: [
          "#3b82f6",
          "#eab308",
          "#22c55e",
          "#ef4444",
        ],

        borderWidth: 0,
      },
    ],
  };

  return (
    <ProtectedRoute>
      <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Dashboard
          </h1>

          <p className="text-slate-400 mt-2">
            Welcome back 👋
          </p>
        </div>

        <Link
          href="/dashboard/applications/new"
          className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold transition"
        >
          + New Application
        </Link>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <Link
          href="/dashboard/applications"
          className="bg-[#111827] rounded-2xl border border-slate-800 p-6 hover:border-blue-500 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
        >
          <p className="text-slate-400">Applications</p>

          <div className="flex items-end justify-between mt-3">
            <h2 className="text-4xl font-bold text-blue-400">
              {stats.total}
            </h2>

            <span className="text-2xl">📄</span>
          </div>
        </Link>

        <Link
          href="/dashboard/interviews"
          className="bg-[#111827] rounded-2xl border border-slate-800 p-6 hover:border-yellow-500 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
        >
          <p className="text-slate-400">Interviews</p>

          <div className="flex items-end justify-between mt-3">
            <h2 className="text-4xl font-bold text-yellow-400">
                {stats.interview}
            </h2>

            <span className="text-2xl">📅</span>
          </div>
        </Link>

        <Link
          href="/dashboard/offers"
          className="bg-[#111827] rounded-2xl border border-slate-800 p-6 hover:border-green-500 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
        >
          <p className="text-slate-400">Offers</p>

          <div className="flex items-end justify-between mt-3">
            <h2 className="text-4xl font-bold text-green-400">
              {stats.offer}
            </h2>

            <span className="text-2xl">🎉</span>
          </div>
        </Link>

        <Link
          href="/dashboard/rejected"
          className="bg-[#111827] rounded-2xl border border-slate-800 p-6 hover:border-red-500 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
        >
          <p className="text-slate-400">Rejected</p>

          <div className="flex items-end justify-between mt-3">
            <h2 className="text-4xl font-bold text-red-400">
              {stats.rejected}
            </h2>

            <span className="text-2xl">❌</span>
          </div>
        </Link>

    </div>

      {/* Chart + Summary */}

      <div className="grid lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 bg-[#111827] rounded-2xl border border-slate-800 p-6">

          <h2 className="text-xl font-semibold text-white mb-6">
            Applications Overview
          </h2>

          <div className="max-w-sm mx-auto">
            <Doughnut data={chartData} />
          </div>

        </div>

        <div className="bg-[#111827] rounded-2xl border border-slate-800 p-6">

          <h2 className="text-xl font-semibold text-white mb-6">
            Quick Summary
          </h2>

          <div className="space-y-5 text-slate-300">

            <div className="flex justify-between">
              <span>Applied</span>
              <span>{stats.applied}</span>
            </div>

            <div className="flex justify-between">
              <span>Interview</span>
              <span>{stats.interview}</span>
            </div>

            <div className="flex justify-between">
              <span>Offers</span>
              <span>{stats.offer}</span>
            </div>

            <div className="flex justify-between">
              <span>Rejected</span>
              <span>{stats.rejected}</span>
            </div>

          </div>

        </div>

      </div>

      {/* Recent Applications */}

      <div className="bg-[#111827] rounded-2xl border border-slate-800">

        <div className="flex items-center justify-between p-6 border-b border-slate-800">

          <h2 className="text-2xl font-semibold text-white">
            Recent Applications
          </h2>

          <Link
            href="/dashboard/applications"
            className="text-purple-400 hover:text-purple-300"
          >
            View All →
          </Link>

        </div>

        <div className="divide-y divide-slate-800">

          {applications.slice(0, 4).map((job) => (

            <div
              key={job.id}
              className="flex items-center justify-between p-6 hover:bg-slate-800 transition"
            >

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white">
                  {job.company.charAt(0)}
                </div>

                <div>

                  <h3 className="font-semibold text-white">
                    {job.company}
                  </h3>

                  <p className="text-sm text-slate-400">
                    {job.role}
                  </p>

                </div>

              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  job.status === "Applied"
                    ? "bg-blue-500/20 text-blue-400"
                    : job.status === "Interview"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : job.status === "Offer"
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {job.status}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  </ProtectedRoute>
 );
}