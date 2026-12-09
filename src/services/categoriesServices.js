import { AppError } from "../errors/AppError.js";
import { loadCategories, saveCategories } from "../persistence/categoriesFile.js";
import crypto from "node:crypto";

export async function createCategory(categoryData) {
  const categories = await loadCategories();

  const normalizedName = categoryData.name.trim().toLowerCase();

  const isDuplicate = categories.some(
    (cat) => cat.name.trim().toLowerCase() === normalizedName,
  );

  if (isDuplicate) {
    throw new AppError("Category already exists. Enter a different name.", 409);
  }

  const newCategory = {
    id: crypto.randomUUID(),
    name: categoryData.name.trim(),
    color: categoryData.color ?? "#FFFFFF",
    createdAt: new Date().toISOString(),
  };

  categories.push(newCategory);

  await saveCategories(categories);

  return newCategory;
}
