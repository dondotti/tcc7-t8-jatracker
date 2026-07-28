"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { applications } from "@/lib/applications";

const STATUSES = ["All", "Applied", "Interview", "Offer", "Rejected"];

export default function ApplicationsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = applications.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusColor: Record<string, string> = {
    Applied: "bg-purple-600",
    Interview: "bg-yellow-500",
    Offer: "bg-green-600",
    Rejected: "bg-red-600",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Applications</h1>
          <p className="text-slate-400 mt-1">
            {filtered.length} of {applications.length} applications
          </p>
        </div>

        <Link
          href="/dashboard/applications/new"
          className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-lg font-semibold"
        >
          + Add Application
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by company or role..."
          className="flex-1 rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white"
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-slate-400">
            No applications match your search.
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-800 text-left">
              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">Role</th>
                <th className="p-4">Blockchain</th>
                <th className="p-4">Status</th>
                <th className="p-4">Applied Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((job) => (
                <tr
                  key={job.id}
                  onClick={() => router.push(`/dashboard/applications/${job.id}`)}
                  className="border-t border-slate-800 hover:bg-slate-800 cursor-pointer transition"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${statusColor[job.status]} flex items-center justify-center font-bold text-white`}>
                        {job.company.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{job.company}</p>
                        <p className="text-xs text-slate-400">{job.workType}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">{job.role}</td>
                  <td className="p-4">{job.blockchain}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${statusColor[job.status]}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="p-4">{job.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}