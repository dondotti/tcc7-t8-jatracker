import { ethers } from "ethers";
import { getIdentityContract } from "./identity";

export async function registerIdentity() {
  try {
    const contract = await getIdentityContract();

    // Temporary hash until IPFS upload is ready
    const fakeResumeHash = ethers.keccak256(
      ethers.toUtf8Bytes("resume-placeholder")
    );

    const tx = await contract.registerIdentity(fakeResumeHash);

    await tx.wait();

    return {
      success: true,
      hash: tx.hash,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error,
    };
  }
}