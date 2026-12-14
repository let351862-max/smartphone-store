const fs = require("fs"),
  assert = require("node:assert/strict"),
  vm = require("vm");
const { recommend } = vm.runInNewContext(
  fs.readFileSync(__dirname + "/web/advisor.js", "utf8") + ";({recommend})",
);
const products = require("./products.json").map((x) => ({ ...x, stock: 20 }));
for (const [query, ids] of Object.entries({
  "iPhone 15": [6],
  "iPhone 15 tầm 30 triệu": [6],
  "iPhone 15 tầm 10 triệu": [],
  "Samsung dưới 10 triệu": [15, 16],
  "chơi game dưới 10 triệu": [22],
  "từ 8 đến 10 triệu": [22, 15, 20],
  "dưới 10.000.000": [20, 15, 22, 25],
})) {
  assert.deepEqual(
    Array.from(recommend(query, products), (x) => x.p.id),
    ids,
  );
  console.log("OK", query, ids);
}
