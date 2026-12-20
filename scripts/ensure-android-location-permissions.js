const fs = require("fs");
const path = require("path");

const manifestPath = path.resolve(__dirname, "..", "android", "app", "src", "main", "AndroidManifest.xml");

if (!fs.existsSync(manifestPath)) {
  console.error("AndroidManifest.xml was not generated. Cannot configure GPS permissions.");
  process.exit(1);
}

let manifest = fs.readFileSync(manifestPath, "utf8");

if (!manifest.includes("<manifest") || !manifest.includes("<application")) {
  console.error("Generated AndroidManifest.xml has an unexpected structure.");
  process.exit(1);
}

const requiredEntries = [
  '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
  '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
  '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
  '<uses-feature android:name="android.hardware.location.gps" android:required="false" />'
];

for (const entry of requiredEntries) {
  const androidName = entry.match(/android:name="([^"]+)"/)[1];
  if (!manifest.includes(androidName)) {
    manifest = manifest.replace(/(<application\b)/, `  ${entry}\n  $1`);
  }
}

fs.writeFileSync(manifestPath, manifest, "utf8");
console.log("Android GPS permissions verified and added to AndroidManifest.xml.");
