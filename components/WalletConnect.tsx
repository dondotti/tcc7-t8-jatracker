"use client";

import { useRouter } from "next/navigation";
import { connectWallet } from "@/lib/web3";
import { useWallet } from "@/context/WalletContext";

export default function WalletConnect() {
  const router = useRouter();

  const {
    address,
    connect,
    disconnect,
  } = useWallet();

  const handleConnect = async () => {
    try {
      const wallet = await connectWallet();

      connect(wallet.address);

      router.push("/dashboard");
    } catch (error) {
      console.error("Wallet connection failed:", error);

       const message =
      error instanceof Error
      ? error.message
      : "Unknown wallet connection error";

  alert(`Wallet connection failed:\n${message}`);
    }
  };

  const handleDisconnect = () => {
    disconnect();

    router.push("/");
  };

  return (
    <>
      {address ? (
        <button
          onClick={handleDisconnect}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
        >
          Disconnect ({address.slice(0, 6)}...{address.slice(-4)})
        </button>
      ) : (
        <button
          onClick={handleConnect}
          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition"
        >
          Connect Wallet
        </button>
      )}
    </>
  );
}