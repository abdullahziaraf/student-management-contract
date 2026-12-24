// Compiles StudentManagement.sol, deploys it to a local Ganache chain
// and adds, updates and retrieves a student. Run: npm install && npm run demo
const fs = require("fs");
const path = require("path");
const solc = require("solc");
const ganache = require("ganache");
const { ethers } = require("ethers");

const FILE = "StudentManagement.sol";

function compile() {
  const input = {
    language: "Solidity",
    sources: { [FILE]: { content: fs.readFileSync(path.join(__dirname, FILE), "utf8") } },
    settings: {
      evmVersion: "paris",
      outputSelection: { "*": { "*": ["abi", "evm.bytecode.object"] } },
    },
  };
  const output = JSON.parse(solc.compile(JSON.stringify(input)));
  if (output.errors) throw new Error(output.errors.map((e) => e.formattedMessage).join("\n"));
  return output.contracts[FILE].StudentManagement;
}

async function main() {
  const { abi, evm } = compile();
  console.log(`Compiled ${FILE} with solc ${solc.version().split("+")[0]}`);

  const provider = new ethers.BrowserProvider(
    ganache.provider({ logging: { quiet: true } }), undefined, { cacheTimeout: -1 });
  const signer = await provider.getSigner();
  const contract = await new ethers.ContractFactory(abi, evm.bytecode.object, signer).deploy();
  await contract.waitForDeployment();
  console.log(`Deployed to local Ganache chain at ${await contract.getAddress()}`);

  const send = async (fn, ...args) => {
    const receipt = await (await contract[fn](...args)).wait();
    console.log(`\n> ${fn}(${args.map((a) => JSON.stringify(a)).join(", ")})`);
    console.log(`  status: ${receipt.status === 1 ? "success" : "failed"}   block: ${receipt.blockNumber}   gas: ${receipt.gasUsed}`);
    console.log(`  tx: ${receipt.hash}`);
  };
  const get = async (id) => {
    const s = await contract.getStudent(id);
    console.log(`\n> getStudent(${id})`);
    console.log(`  id: ${s[0]}   name: ${s[1]}   age: ${s[2]}   department: ${s[3]}`);
  };
  const expectRevert = async (fn, ...args) => {
    console.log(`\n> ${fn}(${args.map((a) => JSON.stringify(a)).join(", ")})`);
    try {
      await contract[fn].staticCall(...args);
    } catch (e) {
      console.log(`  reverted: "${e.reason}"`);
      return;
    }
    throw new Error("expected a revert");
  };

  await send("addStudent", 1, "Ali", 21, "Computer Science");
  await get(1);
  await send("updateStudent", 1, "Ali", 22, "Software Engineering");
  await get(1);
  await expectRevert("addStudent", 1, "Sara", 20, "Computer Science");
  await expectRevert("updateStudent", 5, "Sara", 20, "Computer Science");
  await expectRevert("getStudent", 5);
}

main().then(() => process.exit(0), (e) => { console.error(e); process.exit(1); });
