import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const WalletBalance = ({ contractAddress, account }) => {
  const [balance, setBalance] = useState("0");

  useEffect(() => {
    const fetchBalance = async () => {
      if (!contractAddress || !account) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractAddress, ["function balanceOf(address) view returns (uint256)"], provider);

      try {
        const rawBalance = await contract.balanceOf(account);
        const formatted = ethers.formatUnits(rawBalance, 18); // Adjust decimals if needed
        setBalance(formatted);
      } catch (error) {
        console.error("Error fetching balance:", error);
      }
    };

    fetchBalance();
  }, [contractAddress, account]); // Run the effect whenever the account or contractAddress changes

  return (
    <div>
      <h2>Your Balance</h2>
      <p>JoshCoin Balance: {balance ?? "Loading..."}</p>
    </div>
  );
};

export default WalletBalance;
