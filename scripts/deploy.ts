import "dotenv/config";
import hre from "hardhat"; // default import

async function main() {
  // Compile contracts (optional; Hardhat compiles automatically)
  await hre.run("compile");

  // Get the contract factory from Hardhat runtime
  const Token = await hre.ethers.getContractFactory("MyToken"); // ✅ Use hre.ethers

  // Set initial supply (e.g., 1,000,000 tokens with 18 decimals)
  const initialSupply = hre.ethers.parseUnits("1000000", 18);

  // Deploy the contract
  const token = await Token.deploy(initialSupply);
  await token.deployed();

  console.log("Token deployed to:", token.address);
}

// Handle errors
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
