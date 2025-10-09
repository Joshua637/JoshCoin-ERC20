const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("JoshCoin", function () {
  let joshCoin;
  let owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();

    const JoshCoin = await ethers.getContractFactory("JoshCoin");
    joshCoin = await JoshCoin.deploy();
  });

  it("Should have correct name and symbol", async function () {
    expect(await joshCoin.name()).to.equal("JoshCoin");
    expect(await joshCoin.symbol()).to.equal("JOSH");
  });

  it("Should assign total supply to owner", async function () {
    const ownerBalance = await joshCoin.balanceOf(owner.address);
    expect(await joshCoin.totalSupply()).to.equal(ownerBalance);
  });

  it("Should allow owner to mint tokens up to cap", async function () {
  const burnAmount = ethers.parseUnits("1000", 18);
  await joshCoin.burn(burnAmount);
  await joshCoin.mint(addr1.address, burnAmount);
  expect(await joshCoin.balanceOf(addr1.address)).to.equal(burnAmount);
 });


 it("Should not allow minting over cap", async function () {
  const cap = await joshCoin.cap();
  const overCap = cap + 1n;
  await expect(joshCoin.mint(addr1.address, overCap)).to.be.reverted;
});

  it("Should allow users to burn their tokens", async function () {
    const amount = ethers.parseUnits("100", 18);
    await joshCoin.transfer(addr1.address, amount);
    const joshCoinFromAddr1 = joshCoin.connect(addr1);
    await joshCoinFromAddr1.burn(amount);
    const balance = await joshCoin.balanceOf(addr1.address);
    expect(balance).to.equal(0);
  });

  it("Should block transfers when paused", async function () {
    await joshCoin.pause();
    const amount = ethers.parseUnits("50", 18);
    await expect(joshCoin.transfer(addr1.address, amount)).to.be.reverted;
  });

  it("Should allow transfers when unpaused", async function () {
    await joshCoin.pause();
    await joshCoin.unpause();
    const amount = ethers.parseUnits("50", 18);
    await joshCoin.transfer(addr1.address, amount);
    const balance = await joshCoin.balanceOf(addr1.address);
    expect(balance).to.equal(amount);
  });
});
