import { useState, useEffect } from "react";
import { ethers } from "ethers";
import JoshCoinABI from "../contracts/JoshCoin.json";

export default function useJoshCoin({ contractAddress }) {
  const [hasMetaMask, setHasMetaMask] = useState(true);
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);

  // Detect MetaMask availability
  useEffect(() => {
    if (!window.ethereum) {
      setHasMetaMask(false);
      return;
    }
    setProvider(new ethers.providers.Web3Provider(window.ethereum));
  }, []);

  // Setup contract whenever the provider and contract address are ready
  useEffect(() => {
    if (!provider || !contractAddress) return;
    const joshCoinContract = new ethers.Contract(contractAddress, JoshCoinABI.abi, provider);
    setContract(joshCoinContract);
  }, [provider, contractAddress]);

  // Request account access
  async function connectWallet() {
    try {
      if (!window.ethereum) {
        setHasMetaMask(false);
        return;
      }
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
    } catch (err) {
      setError(err.message);
    }
  }

  // Get balance whenever account or contract changes
  useEffect(() => {
    async function fetchBalance() {
      if (!contract || !account) {
        setBalance(null);
        return;
      }
      try {
        const bal = await contract.balanceOf(account);
        setBalance(ethers.utils.formatUnits(bal, 18));
      } catch (err) {
        setError(err.message);
      }
    }
    fetchBalance();
  }, [contract, account]);

  return {
    hasMetaMask,
    account,
    balance,
    error,
    connectWallet,
  };
}
