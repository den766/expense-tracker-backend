import express from "express";

import {
  createCategoryController,
  getAllCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
  deleteCategoryController,
} from "../controllers/categoriesController.js";

import { categoryValidationMiddleware } from "../middlewares/validateCategory.js";

const categoryRouter = express.Router();

categoryRouter.get("/", getAllCategoriesController);
categoryRouter.get("/:id", getCategoryByIdController);
categoryRouter.post(
  "/",
  categoryValidationMiddleware,
  createCategoryController,
);
categoryRouter.patch(
  "/:id",
  categoryValidationMiddleware,
  updateCategoryController,
);
categoryRouter.delete("/:id", deleteCategoryController);

export default categoryRouter;
