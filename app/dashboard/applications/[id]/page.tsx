import Link from "next/link";
import ApplicationActions from "@/components/ApplicationActions";
import { applications } from "@/lib/applications";

export default async function ApplicationDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const application = applications.find(
    (app) => app.id === Number(id)
  );

  if (!application) {
    return (
      <div className="text-white text-center mt-20">
        <h1 className="text-3xl font-bold">
          Application Not Found
        </h1>

        <p className="text-slate-400 mt-3">
          The application you are looking for does not exist.
        </p>

        <Link
          href="/dashboard/applications"
          className="inline-block mt-8 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl transition"
        >
          ← Back to Applications
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto text-white space-y-8">

      {/* Top Navigation */}

      <Link
        href="/dashboard/applications"
        className="inline-flex items-center text-purple-400 hover:text-purple-300 transition"
      >
        ← Back to Applications
      </Link>

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        <div>

          <h1 className="text-4xl font-bold">
            {application.company}
          </h1>

          <p className="text-slate-400 mt-2 text-lg">
            {application.role}
          </p>

        </div>

       <ApplicationActions company={application.company} />

      </div>

      {/* Details Card */}

      <div className="bg-[#111827] rounded-2xl p-8 border border-slate-800 space-y-8">

        <div className="grid md:grid-cols-2 gap-6">

          <InfoCard title="Blockchain">
            {application.blockchain}
          </InfoCard>

          <InfoCard title="Work Type">
            {application.workType}
          </InfoCard>

          <InfoCard title="Status">
            {application.status}
          </InfoCard>

          <InfoCard title="Resume Version">
            {application.resume}
          </InfoCard>

          <InfoCard title="GitHub">
            <a
              href={application.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:underline break-all"
            >
              {application.github}
            </a>
          </InfoCard>

          <InfoCard title="Portfolio">
            <a
              href={application.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:underline break-all"
            >
              {application.portfolio}
            </a>
          </InfoCard>

        </div>

        <div>

          <h2 className="text-lg font-semibold mb-3">
            Job URL
          </h2>

          <a
            href={application.jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:underline break-all"
          >
            {application.jobUrl}
          </a>

        </div>

        <div>

          <h2 className="text-lg font-semibold mb-3">
            Notes
          </h2>

          <div className="bg-slate-900 rounded-xl p-5 text-slate-300 leading-7">
            {application.notes}
          </div>

        </div>

      </div>

    </div>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

      <p className="text-slate-400 text-sm mb-2">
        {title}
      </p>

      <div className="font-medium break-all">
        {children}
      </div>

    </div>
  );
}