import fs from "fs/promises";
import path from "path";

const filePath = path.join("src", "data", "categories.json");

export async function loadCategories() {
  const data = await fs.readFile(filePath, "utf-8");

  return JSON.parse(data);
}

export async function saveCategories(categories) {
  const data = JSON.stringify(categories,  null, 2);

  await fs.writeFile(filePath, data);
}
