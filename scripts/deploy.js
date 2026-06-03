const hre = require("hardhat")

async function main() {
    const NFT  = await hre.ethers.getContractFactory("NFT");
    // deploy contracts
    const nft  = await NFT.deploy();
    await nft.waitForDeployment();
    console.log("nft deployed to: ", await nft.getAddress());
    const NFTAddress  = await nft.getAddress();
    saveFrontendFiles(NFTAddress  , "NFT");

    const feePercent = 1;
    const Marketplace  = await hre.ethers.getContractFactory("Marketplace");
    const marketplace  = await Marketplace.deploy(feePercent);
    await marketplace.waitForDeployment();
    console.log("marketplace deployed to: ", await marketplace.getAddress());
    const marketplaceAddress  = await marketplace.getAddress();
    saveFrontendFiles(marketplaceAddress  , "Marketplace");
}

function saveFrontendFiles(contractAddress, name) {
  const fs = require("fs");
  const contractsDir = __dirname + "/../src/contractsData";

  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir);
  }

  fs.writeFileSync(
    contractsDir + `/${name}-address.json`,
    JSON.stringify({ address: contractAddress }, undefined, 2)
 );

  const contractArtifact = artifacts.readArtifactSync(name);

  fs.writeFileSync(
    contractsDir + `/${name}.json`,
    JSON.stringify(contractArtifact, null, 2)
  );
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
