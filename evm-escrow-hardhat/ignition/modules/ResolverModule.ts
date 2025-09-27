import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const LIMIT_ORDER_PROTOCOL_ADDRESS = "0x111111125421CA6DC452d289314280a0f8842a65"; 

// Use buildModule to declaratively define the deployment steps
const ResolverModule = buildModule("ResolverModule", (m) => {
    
    const deployedToken = m.contract("MockPermitToken");
    const deployerAddress = m.getAccount(0); 

    const deployedResolver = m.contract("Resolver", [
        deployedToken,       
        deployedToken,       
        deployerAddress      
    ]);

    return { deployedResolver, deployedToken };
});

export default ResolverModule; 
