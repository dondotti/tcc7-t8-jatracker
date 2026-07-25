export default function Topbar() {
  return (
    <div className="flex justify-between items-center mb-10">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          Welcome back 👋
        </p>

      </div>

      <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl text-white font-semibold">
        + New Application
      </button>

    </div>
  );
}