const fs = require("fs/promises");
const main = async () => {
  const info = await fs.readdir(__dirname);
  let mergedContent = [];
  for (const item of info) {
    const infostat = await fs.lstat(item);

    if (item.endsWith(".txt")) {
      const content = await fs.readFile(item, "utf-8");
      mergedContent.push(content);
    }
    console.log(mergedContent);
    await fs.writeFile("merged.txt", mergedContent.join("\n"));
  }
};

main();
