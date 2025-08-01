# ERC20 Token Deployment Guide - Lisk Sepolia

## Dependencies Installation

```bash
npm init -y
npm install --save-dev @nomicfoundation/hardhat-toolbox hardhat
npm install dotenv
```

## Project Setup

1. **Initialize Hardhat**
```bash
npx hardhat init
# Select "Create an empty hardhat.config.js"
```

2. **Create Folders**
```bash
mkdir contracts scripts
```

3. **Add Files**
- Place `MyToken.sol` in `contracts/`
- Place `deploy.js` in `scripts/`
- Create `hardhat.config.js` in root
- Create `.env` file with your private key

4. **Get Test ETH**
- Add Lisk Sepolia network to MetaMask:
  - RPC: `https://rpc.sepolia-api.lisk.com`
  - Chain ID: `4202`
- Get test ETH from [Lisk Sepolia Faucet](https://sepolia-faucet.lisk.com/)

## Deployment

1. **Compile Contract**
```bash
npx hardhat compile
```

2. **Deploy to Lisk Sepolia**
```bash
npx hardhat run scripts/deploy.js --network liskSepolia
```

## Verification

1. **Verify on Blockscout**
```bash
npx hardhat verify --network liskSepolia <CONTRACT_ADDRESS> "My Custom Token" "MCT" 18 1000000
```

2. **Manual Verification**
- Go to [Lisk Sepolia Blockscout](https://sepolia-blockscout.lisk.com/)
- Search for your contract address
- Upload your contract source code

## Network Configuration

**Lisk Sepolia Testnet:**
- RPC URL: `https://rpc.sepolia-api.lisk.com`
- Chain ID: `4202`
- Explorer: `https://sepolia-blockscout.lisk.com`
- Faucet: `https://sepolia-faucet.lisk.com/`

## Token Functions Available

- `transfer(to, amount)` - Transfer tokens
- `approve(spender, amount)` - Approve spending
- `transferFrom(from, to, amount)` - Transfer on behalf
- `mint(to, amount)` - Mint new tokens (owner only)
- `burn(account, amount)` - Burn tokens
- `transferOwnership(newOwner)` - Transfer ownership

[Proof](https://sepolia-blockscout.lisk.com/address/0xFfACf19079a1206a68A69ab5d7d7e674Bbf321c7#code)