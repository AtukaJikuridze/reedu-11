const fs = require("fs").promises;
async function checkFileStats(filePath) {
  const info = await fs.readdir(__dirname);
  for (const item of info) {
    const infostat = await fs.lstat(item);
    if (!infostat.isFile()) {
      await fs.rmdir(item);
    }
  }
}

checkFileStats()
  .catch((err) => console.error("Error:", err))
  .finally(() => console.log("Done"));
