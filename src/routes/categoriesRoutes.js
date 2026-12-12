import express from "express";

import {
  createCategoryController,
  getAllCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
  deleteCategoryController,
} from "../controllers/categoriesController.js";


const categoryRouter = express.Router();

categoryRouter.get("/" , getAllCategoriesController);
categoryRouter.get("/:id" , getCategoryByIdController);
categoryRouter.post("/" , createCategoryController);
categoryRouter.patch("/:id" , updateCategoryController);
categoryRouter.delete("/:id" , deleteCategoryController);



export default categoryRouter;