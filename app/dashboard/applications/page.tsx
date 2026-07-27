"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
export default function ApplicationsPage() {
  const applications = [
    {
       id: 1,
        company: "OpenZeppelin",
        role: "Solidity Developer",
        blockchain: "Ethereum",
        workType: "Remote",
        status: "Applied",
        date: "24 Jul 2026",
  },
  {
        id: 2,
        company: "Chainlink Labs",
        role: "Smart Contract Developer",
        blockchain: "Ethereum",
        workType: "Remote",
        status: "Interview",
        date: "22 Jul 2026",
  },
  {
        id: 3,
        company: "Consensys",
        role: "Blockchain Developer",
        blockchain: "Ethereum",
        workType: "Hybrid",
        status: "Offer",
        date: "20 Jul 2026",
  },
  {
        id: 4,
        company: "Polygon Labs",
        role: "Solidity Developer",
        blockchain: "Polygon",
        workType: "Remote",
        status: "Rejected",
        date: "18 Jul 2026",
  },
  {
        id: 5,
        company: "Arbitrum Foundation",
        role: "Smart Contract Engineer",
        blockchain: "Arbitrum",
        workType: "Remote",
        status: "Applied",
        date: "15 Jul 2026",
      },
    ];

    const router = useRouter();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Applications</h1>

        <button className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-lg font-semibold shadow-lg">
          + Add Application
        </button>
      </div>

      <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
        <table className="w-full">
          <thead className="bg-slate-800 text-left">
            <tr>
              <th className="p-4">Company</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Applied Date</th>
            </tr>
          </thead>

          <tbody>
             {applications.map((job) => (
              <tr
                 key={job.id}
                 className="border-t border-slate-800 hover:bg-slate-800 transition-all duration-300 cursor-pointer"
                 onClick={() => router.push(`/dashboard/applications/${job.id}`)}
              >
                <td className="p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white">
                          {job.company.charAt(0)}
                        </div>

                        <div>
                             <p className="font-medium">{job.company}</p>
                             <p className="text-xs text-slate-400">
                                {job.blockchain} • {job.workType}
                             </p>
                        </div>
                    </div>
                </td>
                <td className="p-4">{job.role}</td>
                <td className="p-4">
                  <span
                     className={`px-3 py-1 rounded-full text-sm font-medium
                        ${
                            job.status === "Applied"
                                ? "bg-blue-500/20 text-blue-400"
                                : job.status === "Interview"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : job.status === "Offer"
                                ? "bg-green-500/20 text-green-400"
                                : "bg-red-500/20 text-red-400"
                        }
                      `}
                    >
                         {job.status}
                     </span>
                 </td>
                <td className="p-4">{job.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}