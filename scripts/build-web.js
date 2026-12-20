const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "index.html");
const outputDir = path.join(root, "www");
const nativeEntry = path.join(root, "src", "native-location.js");
const esbuildBinary = path.join(root, "node_modules", "esbuild", "bin", "esbuild");

if (!fs.existsSync(source)) {
  console.error("Missing index.html in the repository root.");
  process.exit(1);
}
if (!fs.existsSync(nativeEntry)) {
  console.error("Missing src/native-location.js.");
  process.exit(1);
}
if (!fs.existsSync(esbuildBinary)) {
  console.error("Missing esbuild executable. Run npm install before building.");
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(source, path.join(outputDir, "index.html"));

// esbuild/bin/esbuild is a native executable, not a JavaScript file.
// Execute it directly so Linux runners do not try to parse its ELF header as JS.
execFileSync(
  esbuildBinary,
  [
    nativeEntry,
    "--bundle",
    "--platform=browser",
    "--format=iife",
    "--target=es2020",
    "--outfile=" + path.join(outputDir, "native-location.js")
  ],
  { cwd: root, stdio: "inherit" }
);

console.log("Atlas web app and native location bridge built into www/.");
