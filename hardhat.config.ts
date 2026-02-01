import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "dotenv/config";

const RPC_URL = process.env.RPC_URL || "";
const CHAIN_ID = process.env.CHAIN_ID ? Number(process.env.CHAIN_ID) : 0;

// NUNCA commitar chave. Ela fica só no .env local (que já está no .gitignore).
const PRIVATE_KEY_OWNER = process.env.PRIVATE_KEY_OWNER || "";

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    rayls_devnet: {
      url: RPC_URL,
      chainId: CHAIN_ID,
      accounts: PRIVATE_KEY_OWNER ? [PRIVATE_KEY_OWNER] : [],
    },
  },
};

export default config;
