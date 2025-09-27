// test/resolver.test.ts

import { expect } from "chai";
// 1. Correct Import: Replace 'import ethers from "hardhat";' 
// with the standard, typed import:
import { ethers } from "hardhat"; 
import { Signer } from "ethers";

describe("Resolver", function () {
  // It's better to use the generated TypeChain types instead of 'any' for clarity
  let resolver: any; 
  let token: any;
  let takerToken: any;
  let escrowFactory: any;
  let limitOrderProtocol: any;
  let maker: Signer;
  let deployer: Signer;

  beforeEach(async function () {
    // Note: getSigners is injected by the plugin
    [deployer, maker] = await ethers.getSigners();

    const MockToken = await ethers.getContractFactory("MockPermitToken");
    token = await MockToken.connect(deployer).deploy();
    // Note: .deployed() is often not required in modern Hardhat tests, but harmless to keep.
    await token.deployed();

    // ... rest of your deployments using ethers.getContractFactory ...

    const MockTakerToken = await ethers.getContractFactory("MockPermitTakerToken");
    takerToken = await MockTakerToken.connect(deployer).deploy();
    await takerToken.deployed();

    const LOP = await ethers.getContractFactory("LimitOrderProtocol");
    limitOrderProtocol = await LOP.connect(deployer).deploy(token.address);
    await limitOrderProtocol.deployed();

    const EscrowFactory = await ethers.getContractFactory("EscrowFactory");
    escrowFactory = await EscrowFactory.connect(deployer).deploy(
      limitOrderProtocol.address,
      token.address,
      token.address,
      await deployer.getAddress(),
      1800,
      1800
    );
    await escrowFactory.deployed();

    const Resolver = await ethers.getContractFactory("Resolver");
    resolver = await Resolver.connect(deployer).deploy(
      limitOrderProtocol.address,
      escrowFactory.address,
      await deployer.getAddress()
    );
    await resolver.deployed();
  });

  it("should create MakerTraits correctly", async function () {
    // Note: ethers.constants will work here if Ethers v5 is used
    const traits = await resolver.newMakerTraits(
      ethers.constants.AddressZero,
      Math.floor(Date.now() / 1000) + 60,
      false,
      true,
      0
    );
    expect(traits).to.not.equal(0);
  });
});