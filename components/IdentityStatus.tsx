"use client";

import { ethers } from "ethers";
import { useEffect, useState } from "react";
import { getIdentityContract } from "@/lib/identity";

export default function IdentityStatus() {
  const [loading, setLoading] = useState(true);
  const [identity, setIdentity] = useState<any>(null);

  useEffect(() => {
    async function loadIdentity() {
      try {
        const contract = await getIdentityContract();
        const data = await contract.getMyIdentity();
        setIdentity(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    loadIdentity();
  }, []);

  if (loading) {
    return (
      <div className="bg-[#111827] p-6 rounded-xl border border-slate-800">
        Loading identity...
      </div>
    );
  }

  if (!identity || !identity.exists) {
  return (
    <div className="bg-[#111827] p-6 rounded-xl border border-red-500">
      <h2 className="text-lg font-bold text-red-400">
        Identity Not Registered
      </h2>

      <p className="mt-2 text-slate-400">
        Click below to register your identity on-chain.
      </p>

      <button
        onClick={registerIdentity}
        className="mt-5 bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg"
      >
        Register Identity
      </button>
    </div>
  );
}

  async function registerIdentity() {
  try {
    const contract = await getIdentityContract();

    const resumeHash = "0x1234567890123456789012345678901234567890123456789012345678901234";

    const tx = await contract.registerIdentity(resumeHash);

    await tx.wait();

    alert("Identity Registered!");

    window.location.reload();

  } catch (err) {
    console.error(err);
    alert("Registration failed");
  }
}

  return (
    <div className="bg-[#111827] p-6 rounded-xl border border-green-500">
      <h2 className="text-lg font-bold text-green-400">
        ✅ Identity Verified
      </h2>

      <div className="mt-4 space-y-2 text-slate-300">
        <p>
          <strong>ID:</strong> {identity.identityId.toString()}
        </p>

        <p>
          <strong>Wallet:</strong> {identity.wallet}
        </p>

        <p className="break-all">
          <strong>Resume Hash:</strong> {identity.resumeHash}
        </p>
      </div>
    </div>
  );
}