"use client";

import { useState } from "react";

export default function ApplicationActions({
  company,
}: {
  company: string;
}) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="flex gap-3">

        <button
          className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-xl font-semibold"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => setShowModal(true)}
          className="bg-red-600 hover:bg-red-700 transition px-5 py-3 rounded-xl font-semibold"
        >
          🗑 Delete
        </button>

      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

          <div className="w-full max-w-md rounded-2xl bg-[#111827] border border-slate-700 p-8 animate-in fade-in zoom-in duration-200">

            <h2 className="text-2xl font-bold text-white">
              Delete Application
            </h2>

            <p className="text-slate-400 mt-4">
              Are you sure you want to delete
              <span className="font-semibold text-white">
                {" "}
                {company}
              </span>
              ?
            </p>

            <p className="text-red-400 text-sm mt-3">
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3 mt-8">

              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 rounded-lg border border-slate-600 hover:bg-slate-700 transition"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  alert("Delete will be connected to the backend/smart contract later.");
                  setShowModal(false);
                }}
                className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition font-semibold"
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
}