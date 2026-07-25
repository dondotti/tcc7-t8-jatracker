export default function Sidebar() {
  return (
    <aside className="w-72 bg-[#0B1120] border-r border-slate-800 min-h-screen p-6">

      <h1 className="text-2xl font-bold text-white mb-10">
        🚀 Web3 Job Tracker
      </h1>

      <p className="text-slate-500 text-sm mb-8">
        MENU
      </p>

      <div className="space-y-3">

        <a
          href="/dashboard"
          className="block bg-purple-600 text-white px-5 py-3 rounded-xl"
        >
          🏠 Dashboard
        </a>

        <a
          href="/applications"
          className="block text-slate-300 hover:bg-slate-800 px-5 py-3 rounded-xl"
        >
          📄 Applications
        </a>

        <a
          href="/add-application"
          className="block text-slate-300 hover:bg-slate-800 px-5 py-3 rounded-xl"
        >
          ➕ Add Application
        </a>

        <a
          href="/interviews"
          className="block text-slate-300 hover:bg-slate-800 px-5 py-3 rounded-xl"
        >
          📅 Interviews
        </a>

        <a
          href="/offers"
          className="block text-slate-300 hover:bg-slate-800 px-5 py-3 rounded-xl"
        >
          🎉 Offers
        </a>

        <a
          href="/rejected"
          className="block text-slate-300 hover:bg-slate-800 px-5 py-3 rounded-xl"
        >
          ❌ Rejected
        </a>

      </div>

    </aside>
  );
}