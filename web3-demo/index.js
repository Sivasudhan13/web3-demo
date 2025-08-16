import Web3 from "web3";

// Use your Infura HTTPS endpoint
const INFURA_URL =
  "https://mainnet.infura.io/v3/e625c48a880d414ea4c08aabbe9710b8";
const web3 = new Web3(INFURA_URL);

const run = async () => {
  try {
    const blockNumber = await web3.eth.getBlockNumber();
    console.log("✅ Latest Ethereum Block:", blockNumber);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};

run();
