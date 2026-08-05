"use client";

import { useState } from "react";
import { ethers } from "ethers";
import { getApplicationContract } from "@/lib/application";

export default function AddApplicationPage() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    blockchain: "Ethereum",
    workType: "Remote",
    status: "Applied",
    jobUrl: "",
    github: "",
    portfolio: "",
    resumeFile: null as File | null,
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleResumeUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setFormData({
        ...formData,
        resumeFile: file,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    if (!formData.company || !formData.role) {
      alert("Company and Role are required.");
      setLoading(false);
      return;
    }

    console.log(formData);

    if (formData.resumeFile) {
      console.log(formData.resumeFile.name);
    }

    try {
      const contract = await getApplicationContract();

      const applicationData = JSON.stringify({
        company: formData.company,
        role: formData.role,
        blockchain: formData.blockchain,
        workType: formData.workType,
        status: formData.status,
        github: formData.github,
        portfolio: formData.portfolio,
        jobUrl: formData.jobUrl,
        notes: formData.notes,
      });

      const applicationHash = ethers.keccak256(
        ethers.toUtf8Bytes(applicationData)
      );

      const tx = await contract.registerApplication(applicationHash);

      await tx.wait();

      alert("Application successfully registered on the blockchain!");
    } catch (error) {
      console.error(error);
      alert("Transaction failed.");
    }

    setFormData({
      company: "",
      role: "",
      blockchain: "Ethereum",
      workType: "Remote",
      status: "Applied",
      jobUrl: "",
      github: "",
      portfolio: "",
      resumeFile: null,
      notes: "",
    });

    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto text-white">
      <h1 className="text-4xl font-bold mb-2">
        Add New Application
      </h1>

      <p className="text-slate-400 mb-8">
        Track your next Web3 opportunity.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-[#111827] rounded-2xl p-8 space-y-6"
      >
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-2">Company</label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Chainlink Labs"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">Role</label>
            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Solidity Developer"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">
              Blockchain Ecosystem
            </label>

            <select
              name="blockchain"
              value={formData.blockchain}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            >
              <option>Ethereum</option>
              <option>Base</option>
              <option>Polygon</option>
              <option>Arbitrum</option>
              <option>Optimism</option>
              <option>BNB Chain</option>
              <option>Solana</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Work Type</label>

            <select
              name="workType"
              value={formData.workType}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            >
              <option>Remote</option>
              <option>Hybrid</option>
              <option>On-site</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              GitHub Profile
            </label>

            <input
              name="github"
              value={formData.github}
              onChange={handleChange}
              placeholder="https://github.com/yourusername"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">
              Portfolio Website
            </label>

            <input
              name="portfolio"
              value={formData.portfolio}
              onChange={handleChange}
              placeholder="https://yourportfolio.com"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            />
          </div>

          <div>
            <label className="block mb-2">
              Upload Resume (PDF)
            </label>

            <input
              type="file"
              accept=".pdf"
              onChange={handleResumeUpload}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 file:bg-purple-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-md"
            />

            {formData.resumeFile && (
              <p className="text-green-400 mt-2 text-sm">
                Selected: {formData.resumeFile.name}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2">Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
            </select>
          </div>

        </div>

        <div>
          <label className="block mb-2">
            Job URL
          </label>

          <input
            name="jobUrl"
            value={formData.jobUrl}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
          />
        </div>

        <div>
          <label className="block mb-2">
            Notes
          </label>

          <textarea
            rows={5}
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Interview preparation, recruiter contact..."
            className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3"
          />
        </div>

        <div className="flex justify-end">

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 disabled:cursor-not-allowed transition px-8 py-3 rounded-xl font-semibold"
          >
            {loading ? "Saving..." : "Save Application"}
          </button>

        </div>

      </form>
    </div>
  );
}