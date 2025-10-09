import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import WalletBalance from "./WalletBalance";  // Import the WalletBalance component

export default function WalletStatus() {
  const [account, setAccount] = useState(null);
  const [contractAddress, setContractAddress] = useState(""); // Store the contract address
  const [recipient, setRecipient] = useState(""); // Store recipient address
  const [amount, setAmount] = useState(""); // Store amount to send
  const [error, setError] = useState(null); // Handle errors

  // Connect wallet and set up contract instance
  const connectWallet = async () => {
    if (!window.ethereum) {
      setError("MetaMask not detected!");
      return;
    }

    try {
      // Request wallet access
      await window.ethereum.request({ method: "eth_requestAccounts" });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      setAccount(address);
      console.log("Connected to:", address);
    } catch (err) {
      setError("Connection failed: " + err.message);
    }
  };

  // Handle recipient address input change
  const handleRecipientChange = (e) => {
    setRecipient(e.target.value);
  };

  // Handle amount input change
  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  // Function to handle transfer of JoshCoin
  const transferJoshCoin = async () => {
    if (!account || !contractAddress || !recipient || !amount) {
      setError("Please ensure all fields are filled.");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractAddress, ["function transfer(address to, uint256 amount)"], provider.getSigner());

      // Convert amount to the correct token units (18 decimals)
      const formattedAmount = ethers.parseUnits(amount, 18);

      // Send the transaction
      const tx = await contract.transfer(recipient, formattedAmount);
      console.log("Transaction sent, waiting for confirmation...");
      await tx.wait(); // Wait for transaction to be mined

      console.log("Transfer successful!");

      // Optionally, trigger balance update by resetting contractAddress or account state (to refresh WalletBalance)
      // setAccount(account);
    } catch (err) {
      setError("Transfer failed: " + err.message);
    }
  };

  useEffect(() => {
    if (contractAddress && account) {
      console.log("Ready to interact with the contract:", contractAddress);
    }
  }, [contractAddress, account]);

  return (
    <div>
      <h1>JoshCoin Wallet</h1>

      {/* Show error if any */}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* Connect Wallet */}
      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <div>
          <p>Connected Wallet: {account}</p>

          {/* Inputs for recipient and amount */}
          <div>
            <input
              type="text"
              value={recipient}
              onChange={handleRecipientChange}
              placeholder="Recipient Address"
            />
            <input
              type="number"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Amount to Send"
            />
            <button onClick={transferJoshCoin}>Transfer JoshCoin</button>
          </div>

          {/* Display WalletBalance */}
          {contractAddress && account && (
            <WalletBalance contractAddress={contractAddress} account={account} />
          )}
        </div>
      )}
    </div>
  );
}
