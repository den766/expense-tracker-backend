import {
  findExpenses,
  findExpenseById,
  createExpense,
  updateExpenseById,
  deleteExpenseById
} from "../services/expensesServices.js";

export async function getExpenses(req, res) {
  const defualtLimit = 5;
  const expenseQuery = {
    categoryInfo: req.query.category,
    searchInfo: req.query.search,
    sortInfo: req.query.sort,
    page: Number(req.query.page),
    limit: Number(req.query.limit) || defualtLimit,
  };

  const expenses = await findExpenses(expenseQuery);

  res.status(200).json(expenses);
}

export async function getExpenseById(req, res) {
  const id = req.params.id;

  const expense = await findExpenseById(id);

  res.status(200).json({
    expense,
    message: "Succesfully retrieved the resource",
  });
}

export async function createExpenseController(req, res) {
  const expenseData = {
    title: req.body.title,
    amount: req.body.amount,
    category: req.body.category,
    createdAt: req.body.createdAt,
  };

  const newExpense = await createExpense(expenseData);

  res.status(201).json({
    newExpense,
    message: "expense created Sucessfully",
  });
}


export async function updateExpenseController(req, res) {
  const { id } = req.params;
  const { title, amount, category } = req.body;

  const matchingExpense = await updateExpenseById(id, {
    title,
    amount,
    category,
  });

  return res.status(200).json({
    matchingExpense,
    message: "Resource updated successfully",
  });
}

export async function deleteExpenseController(req, res) {
  const { id } = req.params;

  await deleteExpenseById(id);

  return res.status(204).send();
}