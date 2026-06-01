const fs = require('fs');
const path = require('path');

const modulesFilePath = path.join(__dirname, 'src', 'data', 'modules.ts');
let content = fs.readFileSync(modulesFilePath, 'utf8');

// Find where our previous append started
const index = content.indexOf('"id": "python-programming"');
if (index === -1) {
  console.log("python-programming not found, file might already be clean.");
  process.exit(0);
}

// Find the start of that object block (the comma before it)
const sliceIndex = content.lastIndexOf(',', index);
if (sliceIndex === -1) {
  console.error("Could not find the comma before python-programming!");
  process.exit(1);
}

// Truncate and close the array
const restoredContent = content.substring(0, sliceIndex) + '\n];';
fs.writeFileSync(modulesFilePath, restoredContent, 'utf8');
console.log("modules.ts successfully restored to original state!");
