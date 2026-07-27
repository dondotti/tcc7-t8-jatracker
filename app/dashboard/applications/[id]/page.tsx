export default async function ApplicationDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const applications = [
  {
    id: "1",
    company: "OpenZeppelin",
    role: "Solidity Developer",
    blockchain: "Ethereum",
    workType: "Remote",
    status: "Applied",
    github: "https://github.com/dynamightmpire",
    portfolio: "https://portfolio.com",
    resume: "Resume-v3.pdf",
    jobUrl: "https://www.openzeppelin.com/careers",
    notes: "Applied through company careers page.",
  },
  {
    id: "2",
    company: "Chainlink Labs",
    role: "Smart Contract Developer",
    blockchain: "Ethereum",
    workType: "Remote",
    status: "Interview",
    github: "https://github.com/dynamightmpire",
    portfolio: "https://portfolio.com",
    resume: "Resume-v3.pdf",
    jobUrl: "https://chain.link/careers",
    notes: "Technical interview scheduled.",
  },
  {
    id: "3",
    company: "Consensys",
    role: "Blockchain Developer",
    blockchain: "Ethereum",
    workType: "Hybrid",
    status: "Offer",
    github: "https://github.com/dynamightmpire",
    portfolio: "https://portfolio.com",
    resume: "Resume-v3.pdf",
    jobUrl: "https://consensys.io/careers",
    notes: "Offer received. Awaiting response.",
  },
  {
    id: "4",
    company: "Polygon Labs",
    role: "Solidity Developer",
    blockchain: "Polygon",
    workType: "Remote",
    status: "Rejected",
    github: "https://github.com/dynamightmpire",
    portfolio: "https://portfolio.com",
    resume: "Resume-v3.pdf",
    jobUrl: "https://polygon.technology/careers",
    notes: "Application was not shortlisted.",
  },
  {
    id: "5",
    company: "Arbitrum Foundation",
    role: "Smart Contract Engineer",
    blockchain: "Arbitrum",
    workType: "Remote",
    status: "Applied",
    github: "https://github.com/dynamightmpire",
    portfolio: "https://portfolio.com",
    resume: "Resume-v3.pdf",
    jobUrl: "https://arbitrum.foundation",
    notes: "Waiting for recruiter feedback.",
  },
];

const application = applications.find((app) => app.id === id);

if (!application) {
  return (
    <div className="text-white text-center mt-20">
      Application not found.
    </div>
  );
 }

  return (
    <div className="max-w-5xl mx-auto text-white">
      <h1 className="text-4xl font-bold mb-2">
        {application.company}
      </h1>

      <p className="text-slate-400 mb-8">
        {application.role}
      </p>

      <div className="bg-[#111827] rounded-2xl p-8 space-y-6">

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

          <InfoCard title="Resume">
            {application.resume}
          </InfoCard>

          <InfoCard title="GitHub">
            <a
              href={application.github}
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              {application.github}
            </a>
          </InfoCard>

          <InfoCard title="Portfolio">
            <a
              href={application.portfolio}
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              {application.portfolio}
            </a>
          </InfoCard>

        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">
            Job URL
          </h2>

          <a
            href={application.jobUrl}
            target="_blank"
            className="text-purple-400 hover:underline"
          >
            {application.jobUrl}
          </a>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">
            Notes
          </h2>

          <p className="text-slate-300">
            {application.notes}
          </p>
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
    <div className="bg-slate-900 rounded-xl p-5">
      <p className="text-slate-400 text-sm mb-2">
        {title}
      </p>

      <div className="font-medium">
        {children}
      </div>
    </div>
  );
}