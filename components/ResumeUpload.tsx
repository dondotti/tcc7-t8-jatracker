"use client";

import { useState } from "react";
import { registerIdentity } from "@/lib/registerIdentity";

export default function ResumeUpload() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    setLoading(true);
    setMessage("");

    const result = await registerIdentity();

    if (result.success) {
      setMessage("✅ Identity registered successfully!");
    } else {
      setMessage("❌ Failed to register identity.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">
        Resume Verification
      </h2>

      <button
        onClick={handleUpload}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded disabled:bg-gray-400"
      >
        {loading ? "Registering..." : "Upload Resume"}
      </button>

      {message && (
        <p className="mt-4 text-sm font-medium">
          {message}
        </p>
      )}
    </div>
  );
}