import { AppError } from "../errors/AppError.js";
import { loadExpenses, saveExpenses } from "../persistence/expensesFile.js";
import crypto from "node:crypto";

export async function findExpenses(expenseQuery) {
  const expenses = await loadExpenses();

  let result = expenses;

  if (expenseQuery.categoryInfo) {
    result = result.filter(
      (expense) => expense.category === expenseQuery.categoryInfo.toLowerCase(),
    );
  }

  if (expenseQuery.searchInfo) {
    result = result.filter((expense) =>
      expense.title
        .toLowerCase()
        .includes(expenseQuery.searchInfo.toLowerCase()),
    );
  }

  if (expenseQuery.sortInfo === "amount_asc") {
    result = result.toSorted((a, b) => a.amount - b.amount);
  }

  if (expenseQuery.sortInfo === "amount_desc") {
    result = result.toSorted((a, b) => b.amount - a.amount);
  }

  if (expenseQuery.page) {
    const totalPages = Math.ceil(result.length / expenseQuery.limit);

    if (expenseQuery.page > totalPages) {
      throw new AppError("Page out of range", 404);
    }

    const start = (expenseQuery.page - 1) * expenseQuery.limit;

    const end = start + expenseQuery.limit;

    result = result.slice(start, end);
  }

  return result;
}

export async function findExpenseById(id) {
  const expenses = await loadExpenses();

  const result = expenses.find((expense) => expense.id === id);

  if (!result) {
    throw new AppError("Expense not found", 404);
  }

  return result;
}

export async function createExpense(expenseData) {
  const expenses = await loadExpenses();

  const newExpense = {
    id: crypto.randomUUID(),
    title: expenseData.title,
    amount: expenseData.amount,
    category: expenseData.category,
    createdAt: new Date().toISOString(),
  };

 

  expenses.push(newExpense);

  await saveExpenses(expenses);

  return newExpense;
}

export async function updateExpenseById(id, updates) {
  const expenses = await loadExpenses();

  const matchingExpense = expenses.find(
    (expense) => expense.id === id
  );

  if (!matchingExpense) {
    throw new AppError("Expense not found", 404);
  }

  const { title, amount, category } = updates;

  matchingExpense.title = title;
  matchingExpense.amount = amount;
  matchingExpense.category = category;

  await saveExpenses(expenses);

  return matchingExpense;
}


export async function deleteExpenseById(id) {
  const expenses = await loadExpenses();

  const requestedExpense = expenses.find(
    (expense) => expense.id === id
  );

  if (!requestedExpense) {
    throw new AppError("Expense not found", 404);
  }

  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== id
  );

  await saveExpenses(updatedExpenses);
}