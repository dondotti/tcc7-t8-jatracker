"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: "🏠",
    },
    {
      name: "Applications",
      href: "/dashboard/applications",
      icon: "📄",
    },
    {
      name: "Add Application",
      href: "/dashboard/applications/new",
      icon: "➕",
    },
    {
      name: "Identity",
      href: "/dashboard/identity",
      icon: "🪪",
    },
    {
      name: "Interviews",
      href: "/dashboard/interviews",
      icon: "📅",
    },
    {
      name: "Offers",
      href: "/dashboard/offers",
      icon: "🎉",
    },
    {
      name: "Rejected",
      href: "/dashboard/rejected",
      icon: "❌",
    },
  ];

  return (
    <aside className="w-72 bg-[#0B1120] border-r border-slate-800 min-h-screen p-6">

      <h1 className="text-2xl font-bold text-white mb-10">
        🚀 Web3 Job Tracker
      </h1>

      <p className="text-slate-500 text-sm mb-8">
        MENU
      </p>

      <div className="space-y-3">

        {menuItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : item.href === "/dashboard/applications"
              ? pathname === "/dashboard/applications"
              : pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-5 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-purple-600 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.icon} {item.name}
            </Link>
          );
        })}

      </div>

    </aside>
  );
}