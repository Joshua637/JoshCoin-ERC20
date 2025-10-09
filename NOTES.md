# 🧠 Project reflection Notes

This file documents key technical insights, gotchas, and lessons learned while building the JoshCoin ERC-20 dApp.


🚧 Key Gotchas and Lessons Learned !

---

## ⚙️ Environment & Configuration

- **React Environment Variables** must be prefixed with `REACT_APP_` or they won’t be loaded by Vite/CRA.
- **.env files** should never be committed — use `.gitignore` to keep sensitive data (e.g., contract addresses, API keys) private.
- Confirm the **contract address** in your frontend `.env` matches what’s deployed and verified on **Etherscan**.

---

## 🧩 Dependencies & Compatibility

- **Hardhat** and **Ethers.js** version mismatch can cause dependency chaos.  
  - Example: Hardhat v3 prefers Ethers v6, but older plugins expect v5.
- Keep your `hardhat.config.cjs` or `.js` file consistent with your module type (ESM vs CommonJS).  
  - `require()` only works in CJS, while `import` needs ESM (`"type": "module"`).

---

## 🧪 Testing & Security

- Use **Mocha + Chai** for smart contract testing.  
  Write small, focused tests instead of long integration tests.
- Learned to implement **transfer caps** both in Solidity and frontend validation to prevent token abuse.

---

## 💡 UI & UX Observations

-  Added form validation in the React frontend to prevent users from sending more than 1,000 JOSH per transaction — reflecting the project’s tokenomics design, which limits large transfers to promote fair token distribution and prevent misuse.
- Errors and wallet connection issues are displayed clearly to improve user feedback.
- MetaMask connection was wrapped in a hook (`useWallet`) to keep the code clean and reusable.