import { AppError } from "../errors/AppError.js";
import {
  loadCategories,
  saveCategories,
} from "../persistence/categoriesFile.js";
import { loadExpenses, saveExpenses } from "../persistence/expensesFile.js";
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
    isDefault: false,
  };

  categories.push(newCategory);

  await saveCategories(categories);

  return newCategory;
}

export async function getAllCategories() {
  const categories = await loadCategories();

  return categories;
}

export async function getCategoryById(id) {
  const categories = await loadCategories();

  const result = categories.find((cat) => cat.id === id);

  if (!result) {
    throw new AppError("requested Category not found", 404);
  }

  return result;
}

export async function updateCategoryById(id, updateData) {
  const categories = await loadCategories();

  const matchingCategory = categories.find((cat) => cat.id === id);

  if (!matchingCategory) {
    throw new AppError("Category not found", 404);
  }

  const { name, color } = updateData;

  const normalizedUpdatedName = name.trim().toLowerCase();

  const isDuplicateCategoryName = categories.some(
    (cat) =>
      cat.id !== id && cat.name.trim().toLowerCase() === normalizedUpdatedName,
  );

  if (isDuplicateCategoryName) {
    throw new AppError("Category Already Exist try a new one ", 409);
  }

  matchingCategory.name = name.trim();

  if (color !== undefined) {
    matchingCategory.color = color;
  }

  await saveCategories(categories);

  return matchingCategory;
}

export async function deleteCategory(id) {
  const categories = await loadCategories();
  const expenses = await loadExpenses();

  const requestedCategory = categories.find((cat) => cat.id === id);

  if (!requestedCategory) {
    throw new AppError("Category doesn't exist", 404);
  }

  if (requestedCategory.isDefault === true) {
    throw new AppError("Default categories cannot be deleted", 403);
  }

  if (requestedCategory.name.trim().toLowerCase() === "other") {
    throw new AppError("The Other category cannot be deleted", 409);
  }

  const expensesBelongToDeletedCategory = expenses.filter(
    (expense) => expense.category === requestedCategory.name,
  );

  const otherCategoryExists = categories.some(
    (cat) => cat.name.trim().toLowerCase() === "other",
  );

  if (!otherCategoryExists && expensesBelongToDeletedCategory.length > 0) {
    categories.push({
      id: crypto.randomUUID(),
      name: "Other",
      color: "#FFFFFF",
      createdAt: new Date().toISOString(),
    });
  }

  expensesBelongToDeletedCategory.forEach((expense) => {
    expense.category = "Other";
  });

  const updatedCategories = categories.filter((cat) => cat.id !== id);

  await saveCategories(updatedCategories);

  if (expensesBelongToDeletedCategory.length > 0) {
    await saveExpenses(expenses);
  }
}
