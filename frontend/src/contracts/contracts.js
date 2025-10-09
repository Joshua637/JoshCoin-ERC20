
import { ethers } from "ethers";
import JoshCoinABI from "./abis/JoshCoin.json"; // ABI JSON from the contract

const tokenAddress = process.env.REACT_APP_CONTRACT_ADDRESS;
console.log("Token address from env:", tokenAddress);


function getContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed");
  }
  
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  const contract = new ethers.Contract(tokenAddress, JoshCoinABI.abi, signer);
  
  return contract;
}

export default getContract;
