import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import StatCard from "@/components/StatCard";

export default function Dashboard() {
  return (
    <div className="flex bg-[#070B17] min-h-screen">

      <Sidebar />

      <main className="flex-1 p-10">

        <Topbar />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

          <StatCard
            title="Applications"
            value={37}
            color="bg-purple-600"
          />

          <StatCard
            title="Interviews"
            value={12}
            color="bg-blue-600"
          />

          <StatCard
            title="Offers"
            value={3}
            color="bg-green-600"
          />

          <StatCard
            title="Rejected"
            value={14}
            color="bg-red-600"
          />

          <StatCard
            title="Active"
            value={5}
            color="bg-orange-500"
          />

        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-10">

          <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800">

            <h2 className="text-white text-xl font-bold mb-6">
              Applications Overview
            </h2>

            <div className="h-80 rounded-xl bg-slate-800 flex items-center justify-center text-slate-500">
              📈 Chart Coming Soon
            </div>

          </div>

          <div className="bg-slate-900 rounded-2xl p-8 border border-slate-800">

            <h2 className="text-white text-xl font-bold mb-6">
              Recent Applications
            </h2>

            <div className="space-y-5">

              <div className="flex justify-between text-white">
                <span>Google</span>
                <span className="text-green-400">Interview</span>
              </div>

              <div className="flex justify-between text-white">
                <span>Microsoft</span>
                <span className="text-yellow-400">Applied</span>
              </div>

              <div className="flex justify-between text-white">
                <span>Amazon</span>
                <span className="text-red-400">Rejected</span>
              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}