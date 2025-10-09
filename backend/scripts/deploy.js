const { ethers } = require("hardhat");

async function main() {
  const name = "JoshCoin";
  const symbol = "JOSH";
  const cap = ethers.utils.parseUnits("1000000", 18); // 1 million max supply
  const initialSupply = ethers.utils.parseUnits("1000000", 18); // 1 million initial supply

  const JoshCoin = await ethers.getContractFactory("JoshCoin");
  const token = await JoshCoin.deploy(name, symbol, cap, initialSupply);

  await token.deployed();

  console.log("JoshCoin deployed to:", token.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
