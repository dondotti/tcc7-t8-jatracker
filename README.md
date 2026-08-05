# JATracker

JATracker is a blockchain-powered Job Application Tracker built on the Ethereum Sepolia Testnet. It enables users to create a decentralized professional identity and securely track the lifecycle of their job applications using smart contracts.

---

# Project Architecture

```text
Frontend (Next.js)
        │
        ▼
Backend/API
        │
        ▼
Ethereum Sepolia
        │
        ├── Identity.sol
        └── Application.sol
```

The frontend communicates with the backend for application data, while blockchain interactions are performed through the deployed smart contracts.

---

# Features

- Wallet-based authentication
- Decentralized Identity Management
- On-chain Job Application Tracking
- Immutable Application Timeline
- Resume Hash Storage
- Status Updates
- Audit Trail
- Application Ownership Verification

---

# Smart Contracts

## Identity.sol

Responsible for:

- Registering identities
- Updating resume hashes
- Revoking identities
- Reactivating identities
- Identity verification

---

## Application.sol

Responsible for:

- Registering job applications
- Storing application hashes
- Managing application lifecycle
- Maintaining immutable timelines
- Recording timestamps

Application registration requires an **Active Identity**.

---

# Deployment

Current Sepolia deployment information can be found in:

```text
contracts/deployments/sepolia.json
```

---

# ABI Files

Identity ABI

```text
contracts/Identity.abi.json
```

Application ABI

```text
contracts/Application.abi.json
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
SEPOLIA_RPC_URL=YOUR_SEPOLIA_RPC_URL
PRIVATE_KEY=YOUR_PRIVATE_KEY
```

**Never commit your private key.**

---

# Installation

Install project dependencies:

```bash
npm install
```

---

# Running the Frontend

```bash
npm run dev
```

---

# Smart Contract Development

Compile contracts:

```bash
cd contracts
forge build
```

Run tests:

```bash
forge test
```

Current status:

- Identity Tests: 14 Passing
- Application Tests: 27 Passing

**Total:** 43 Passing, 0 Failing

---

# Deploying Contracts

Deploy Identity:

```bash
forge script script/DeployIdentity.s.sol:DeployIdentity \
--rpc-url $SEPOLIA_RPC_URL \
--broadcast
```

Deploy Application:

```bash
forge script script/DeployApplication.s.sol:DeployApplication \
--rpc-url $SEPOLIA_RPC_URL \
--broadcast
```

---

# Network

Ethereum Sepolia Testnet

---

# License

MIT