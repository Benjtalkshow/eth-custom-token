const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const tokenName = "My Custom Token";
  const tokenSymbol = "MCT";
  const tokenDecimals = 18;
  const totalSupply = 1000000;

  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const myToken = await MyToken.deploy(tokenName, tokenSymbol, tokenDecimals, totalSupply);
  await myToken.waitForDeployment();
  
  const contractAddress = await myToken.getAddress();
  console.log("Contract deployed to:", contractAddress);
  console.log("Explorer:", `https://sepolia-blockscout.lisk.com/address/${contractAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });