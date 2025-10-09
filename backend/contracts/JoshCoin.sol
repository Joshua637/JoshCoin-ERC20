// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Capped.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

contract JoshCoin is ERC20Capped, ERC20Burnable, Pausable, Ownable {

    // Max tokens allowed per transfer (1000 JOSH)
    uint256 public constant MAX_TRANSFER_AMOUNT = 1000 * 10 ** 18;

    constructor(
        string memory name,
        string memory symbol,
        uint256 cap,
        uint256 initialSupply
    )
        ERC20(name, symbol)
        ERC20Capped(cap)
        Ownable(msg.sender) // Sets the deployer as the owner
    {
        _mint(msg.sender, initialSupply);
    }

    // Allows owner to pause the contract
    function pause() public onlyOwner {
        _pause();
    }

    // Allows owner to unpause the contract
    function unpause() public onlyOwner {
        _unpause();
    }

    //  Custom transfer logic: prevent sending > 1000 JOSH at once
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Capped)
    {
        require(!paused(), "Token transfer while paused");

        // Only enforce transfer cap for non-minting/non-burning transfers
        if (from != address(0) && to != address(0)) {
            require(value <= MAX_TRANSFER_AMOUNT, "Transfer exceeds 1000 JOSH limit");
        }

        super._update(from, to, value);
    }
}
