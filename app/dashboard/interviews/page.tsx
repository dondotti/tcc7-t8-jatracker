"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { applications } from "@/lib/applications";

export default function InterviewsPage() {
  const router = useRouter();

  const interviews = applications.filter(
    (job) => job.status === "Interview"
  );

  return (
    <div>

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Interviews
          </h1>

          <p className="text-slate-400 mt-1">
            Applications currently in the interview stage.
          </p>
        </div>

        <Link
          href="/dashboard/applications/new"
          className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-lg font-semibold"
        >
          + Add Application
        </Link>

      </div>

      <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">

        {interviews.length === 0 ? (

          <div className="p-10 text-center text-slate-400">
            No interview applications yet.
          </div>

        ) : (

          <table className="w-full">

            <thead className="bg-slate-800 text-left">

              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">Role</th>
                <th className="p-4">Blockchain</th>
                <th className="p-4">Applied Date</th>
              </tr>

            </thead>

            <tbody>

              {interviews.map((job) => (

                <tr
                  key={job.id}
                  onClick={() =>
                    router.push(`/dashboard/applications/${job.id}`)
                  }
                  className="border-t border-slate-800 hover:bg-slate-800 cursor-pointer transition"
                >

                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center font-bold text-white">
                        {job.company.charAt(0)}
                      </div>

                      <div>

                        <p className="font-medium">
                          {job.company}
                        </p>

                        <p className="text-xs text-slate-400">
                          {job.workType}
                        </p>

                      </div>

                    </div>

                  </td>

                  <td className="p-4">
                    {job.role}
                  </td>

                  <td className="p-4">
                    {job.blockchain}
                  </td>

                  <td className="p-4">
                    {job.date}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>
  );
}