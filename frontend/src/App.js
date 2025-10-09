
import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import abiFile from "./abi/JoshCoin.json";

// contract address assinged to address stored under REACT_APP_JOSHCOIN_CONTRACT

export const CONTRACT_ADDRESS = process.env.REACT_APP_JOSHCOIN_CONTRACT;



function App() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [balance, setBalance] = useState("0");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState(null);

  const handleError = (msg) => {
    setError(msg);
    console.error(msg);
  };

  // Log environment to confirm
  console.log("Loaded contract address:", CONTRACT_ADDRESS);

  // Connect wallet
  const connectWallet = async () => {
    if (!window.ethereum) return handleError("MetaMask not detected!");

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      if (!CONTRACT_ADDRESS || !ethers.isAddress(CONTRACT_ADDRESS)) {
        throw new Error("Invalid contract address: " + CONTRACT_ADDRESS);
      }

      const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, abiFile.abi, signer);

      setAccount(address);
      setContract(contractInstance);

      fetchBalance(contractInstance, address);
    } catch (err) {
      handleError("Wallet connection failed: " + err.message);
    }
  };

  // Fetch balance
  const fetchBalance = useCallback(async (ctr = contract, acc = account) => {
    if (!ctr || !acc) return;
    try {
      const bal = await ctr.balanceOf(acc);
      setBalance(ethers.formatUnits(bal, 18));
    } catch (err) {
      handleError("Failed to fetch balance: " + err.message);
    }
  }, [contract, account]);

  // Transfer tokens
  const transferJoshCoin = async () => {
    if (!contract || !account) return;

    try {
      const amt = ethers.parseUnits(amount, 18);
      const tx = await contract.transfer(recipient, amt);
      await tx.wait();
      fetchBalance();
    } catch (err) {
      handleError("Transaction failed: " + err.message);
    }
  };

if (parseFloat(amount) > 1000) {
  setError(" You cannot send more than 1000 JOSH per transaction.");
  return; // stop here — don't trigger MetaMask
}

  return (
    <div style={{ padding: "20px" }}>
      <h1>JoshCoin dApp</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <>
          <p>Account: {account}</p>
          <p>Balance: {balance} JOSH</p>

          <div>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Recipient Address"
            />
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount"
            />
            <button onClick={transferJoshCoin}>Send</button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
