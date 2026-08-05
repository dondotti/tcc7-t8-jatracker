"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ethers } from "ethers";
import { getIdentityContract } from "@/lib/identity";

export default function IdentityPage() {
  const router = useRouter();

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleResumeUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setResumeFile(file);
    }
  };

  const registerIdentity = async () => {
    if (!resumeFile) {
      alert("Please upload your resume.");
      return;
    }

    try {
      setLoading(true);

      const buffer = await resumeFile.arrayBuffer();

      const resumeHash = ethers.keccak256(
        new Uint8Array(buffer)
      );

      const contract = await getIdentityContract();

      const tx = await contract.registerIdentity(resumeHash);

      await tx.wait();

      alert("Identity Registered Successfully!");

      router.push("/dashboard/applications/new");
    } 
    catch (err: any) {
        console.error("FULL ERROR:", err);

        alert(
            err.reason ||
            err.shortMessage ||
            err.message ||
            "Registration failed."
        );
            } finally {
            setLoading(false);
            }
        };

  return (
    <div className="max-w-2xl mx-auto text-white">

      <h1 className="text-4xl font-bold mb-3">
        Register Identity
      </h1>

      <p className="text-slate-400 mb-8">
        Register your wallet before submitting job applications.
      </p>

      <div className="bg-[#111827] rounded-2xl p-8">

        <label className="block mb-3">
          Upload Resume (PDF)
        </label>

        <input
          type="file"
          accept=".pdf"
          onChange={handleResumeUpload}
          className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 file:bg-purple-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-md"
        />

        {resumeFile && (
          <p className="mt-3 text-green-400">
            {resumeFile.name}
          </p>
        )}

        <button
          onClick={registerIdentity}
          disabled={loading}
          className="mt-8 w-full bg-purple-600 hover:bg-purple-700 rounded-xl py-4 font-semibold disabled:opacity-50"
        >
          {loading
            ? "Registering..."
            : "Register Identity"}
        </button>

      </div>

    </div>
  );
}