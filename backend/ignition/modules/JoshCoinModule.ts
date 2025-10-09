import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("JoshCoinModule", (m) => {
  const name = "JoshCoin";
  const symbol = "JOSH";
  const cap = 1_000_000n * 10n ** 18n; // 1 million token cap
  const initialSupply = 1_000_000n * 10n ** 18n; // initial supply = 1 million

  const joshCoin = m.contract("JoshCoin", [name, symbol, cap, initialSupply]);

  return { joshCoin };
});
