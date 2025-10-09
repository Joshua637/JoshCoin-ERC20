
# 🪙 JoshCoin (ERC-20 Token dApp)

## 📖 Project Context

JoshCoin is a full-stack ERC-20 token project built to demonstrate smart contract development, blockchain integration, and dynamic frontend interaction.

Users can connect their MetaMask wallet, view balances, and send JoshCoin (JOSH) tokens through a simple React UI - all deployed on the Sepolia Testnet.

This project showcases both the **frontend (React + Ethers.js)** and **backend (Hardhat + Solidity)** components working together in a real-world blockchain dApp setup.

---

## 🚀 Project Overview

JoshCoin is an ERC-20 compliant token built using **Solidity** and deployed via **Hardhat**.  
The smart contract includes:

- 🪙 **Capped Supply:** 1,000,000 JOSH tokens minted on deployment.  
- 🚫 **Transfer Limit:** Max 1,000 JOSH tokens per transaction. 
- ⏸️ **Pause Functionality:** Owner can pause token transfers.  
- 🔐 **Ownership Control:** Only contract owner can mint or pause.  

The frontend enables users to:
- Connect MetaMask to the Sepolia testnet.  
- View wallet balance and transaction updates in real time.
- Send JoshCoin tokens to another address.  
- Receive validation and error messages for invalid or excessive transfers.  

---

## 🧠 Tech Stack

|------------|----------------|
| **Smart Contract** | Solidity (ERC-20 Standard) |
| **Blockchain Network** | Sepolia Testnet (via Infura) |
| **Framework** | Hardhat (Compilation, Testing & Deployment) |
| **Frontend** | React + Ethers.js v6 |
| **Language** | JavaScript / TypeScript |
| **Wallet Integration** | MetaMask |
| **Environment Management** | dotenv (.env) for secure variables |
| **IDE / Tools** | Visual Studio Code (VSCode), Node.js (npm), PowerShell / CMD |
| **Version Control** | Git & GitHub |

---

## 🧩 Tools & Technologies

### 🏗️ Backend
- **Hardhat** — development framework for compiling, deploying, and testing smart contracts.  
- **OpenZeppelin Contracts** — standard ERC-20 implementation with secure extensions (`Ownable`, `Pausable`, `Capped`).  
- **Hardhat Ignition** — structured deployment of contracts.  
- **Chai / Mocha** — testing frameworks for Solidity test cases.  
- **dotenv** — manages sensitive environment variables like private keys and RPC URLs.  
- **Ethers.js v6** — interacts with deployed contracts programmatically.  
- **Infura (Sepolia Endpoint)** — RPC node provider for deploying to testnet.

### 💻 Frontend
- **React (CRA)** — UI for wallet connection, balance display, and token transfer.  
- **Ethers.js v6** — communicates with the deployed smart contract and MetaMask.  
- **MetaMask** — injected browser wallet for user authentication and transaction signing.  
- **React Hooks** — manages state (`useState`, `useEffect`, `useCallback`).  
- **dotenv** — securely injects the contract address via environment variables.  
- **Custom Validation** — enforces 1,000 JOSH max per transaction.

---

## ⚙️ Setup Instructions

### 🔹 Prerequisites
- Node.js (v18).
- MetaMask browser extension.
- Sepolia test ETH (for gas fees).


