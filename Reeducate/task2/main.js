const fs = require("fs/promises");

const indexJsContent = `
const fs = require("fs");
const path = require("path");

const messagePath = path.join(__dirname, "../message.txt");
fs.writeFileSync(messagePath, "Hello Node.js from index.js!");

let text = fs.readFileSync(messagePath, "utf-8");
let reversed = text.split("").reverse().join("");

fs.writeFileSync(messagePath, reversed);
`;
const main = async () => {
  await fs.mkdir("testFolder", { recursive: true });
  await fs.writeFile("testFolder/index.js", indexJsContent);
};

main();
