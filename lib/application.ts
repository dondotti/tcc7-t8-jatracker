import { ethers } from "ethers";
import ApplicationABI from "../contracts/out/Application.sol/Application.json";

const CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_APPLICATION_ADDRESS!;

export async function getApplicationContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);

  const signer = await provider.getSigner();

  return new ethers.Contract(
    CONTRACT_ADDRESS,
    ApplicationABI.abi,
    signer
  );
}