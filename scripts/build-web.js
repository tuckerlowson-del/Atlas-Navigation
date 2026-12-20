const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const source = path.join(root, "index.html");
const outputDir = path.join(root, "www");
if (!fs.existsSync(source)) {
  console.error("Missing index.html in the repository root.");
  process.exit(1);
}
fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(source, path.join(outputDir, "index.html"));
console.log("Atlas web app copied into www/");
