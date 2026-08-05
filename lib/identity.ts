import { ethers } from "ethers";
import IdentityABI from "../contracts/out/Identity.sol/Identity.json";

const CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_IDENTITY_CONTRACT!;

export async function getIdentityContract() {
  console.log("Identity address:", CONTRACT_ADDRESS);

  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new ethers.Contract(
    CONTRACT_ADDRESS,
    IdentityABI.abi,
    signer
  );
}