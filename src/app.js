import express from "express";
import cors from "cors";

import { requestLogger } from "./middlewares/requestLogger.js";
import { notFoundMiddleware } from "./middlewares/notFoundMiddleware.js";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";

import expenseRouter from "./routes/expensesRouter.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use("/api/expenses", expenseRouter);

app.use(notFoundMiddleware);
app.use(globalErrorHandler);

export default app;
