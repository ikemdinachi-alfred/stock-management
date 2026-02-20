const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../../data/inventory.json");

function readAll() {
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath));
}

function saveAll(items) {
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
}

module.exports = { readAll, saveAll };
