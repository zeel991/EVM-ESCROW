
import {ethers}  from "hardhat"; 

async function main() {
  
  const [deployer] = await ethers.getSigners();
  
  const Resolver = await ethers.getContractFactory("Resolver");
  
  const resolver = await Resolver.connect(deployer).deploy(
    ethers.constants.AddressZero, 
    ethers.constants.AddressZero,
    await deployer.getAddress()
  );
  
  await resolver.deployed();
  
  console.log("Resolver deployed at:", resolver.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});