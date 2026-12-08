import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    // Optional: set RIGGED_ROLL_OWNER in packages/hardhat/.env (or replace below)
    // if you deploy with a generated deployer account instead of your MetaMask wallet.
    const ownerAddress = process.env.RIGGED_ROLL_OWNER;
    if (ownerAddress && ownerAddress.toLowerCase() !== env.namedAccounts.deployer.toLowerCase()) {
      try {
        await env.execute(riggedRoll, {
          functionName: "transferOwnership",
          args: [ownerAddress as `0x${string}`],
          account: env.namedAccounts.deployer,
        });
      } catch (err) {
        console.log(err);
      }
    }
  },
  { tags: ["RiggedRoll"] },
);
