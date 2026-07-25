export default function Navbar() {
  return (
   <nav className="bg-[#0B1120] border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <div>
          <h1 className="text-2xl font-bold text-white">
            🚀 Web3 Job Tracker
          </h1>

          <p className="text-sm text-slate-400">
            Blockchain Powered Job Application Tracker
          </p>
        </div>

        <div className="flex gap-8 text-slate-300">

          <a href="/" className="hover:text-purple-400">
            Home
          </a>

          <a href="/dashboard" className="hover:text-purple-400">
            Dashboard
          </a>

          <a href="#" className="hover:text-purple-400">
            About
          </a>

        </div>

      </div>
    </nav>
  );
}