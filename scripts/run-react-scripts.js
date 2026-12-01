const { spawnSync } = require("child_process");

const command = process.argv[2];

if (command !== "start" && command !== "build") {
    console.error("Usage: node scripts/run-react-scripts.js <start|build>");
    process.exit(1);
}

const nodeMajorVersion = Number(process.versions.node.split(".")[0]);
const args = [];

if (nodeMajorVersion >= 17) {
    args.push("--openssl-legacy-provider");
}

args.push(require.resolve(`react-scripts/scripts/${command}.js`));

const result = spawnSync(process.execPath, args, { stdio: "inherit" });

if (result.error) {
    console.error(result.error);
    process.exit(1);
}

process.exit(result.status === null ? 1 : result.status);
