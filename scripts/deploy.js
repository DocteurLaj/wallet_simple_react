const hre = require('hardhat');

async function main() {

    const Wallet = await hre.ethers.getContractFactory("Wallet");
    const wallet = await Wallet.deploy();

  
    // Attendre la confirmation avec getAddress()
  console.log("Transaction sent, waiting for deployment...");
  const deploymentReceipt = await wallet.deploymentTransaction().wait();
  console.log("Wallet deployed to:", deploymentReceipt.contractAddress);
    
}

main()
    .then(() => process.exit(0))
    .catch((error) => {  // Correction syntaxique : parenthèse en trop supprimée
        console.error("Erreur lors du déploiement :", error);
        process.exit(1);
    });


