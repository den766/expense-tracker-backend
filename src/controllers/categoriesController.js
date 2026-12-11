import { createCategory , getAllCategories , getCategoryById , updateCategoryById , deleteCategory} from "../services/categoriesServices.js";

export async function createCategoryController(req, res) {
  const categoryData = {
    name: req.body.name,
    color: req.body.color,
  };

  const newCategory = await createCategory(categoryData);

  res.status(201).json({
    newCategory,
    message: "category Created Successfully",
  });
}

export async function getAllCategoriesController(req, res) {
  const categories = await getAllCategories();

  res.status(200).json({
    message: "Categories fetched successfully",
    data: categories,
  });
}

export async function getCategoryByIdController(req, res) {
  const { id } = req.params;

  const category = await getCategoryById(id);

  res.status(200).json({
    message: "Category fetched successfully",
    data: category,
  });
}


export async function updateCategoryController(req, res) {
  const { id } = req.params;
  const updateData = req.body;

  const updatedCategory = await updateCategoryById(id, updateData);

  res.status(200).json({
    message: "Category updated successfully",
    data: updatedCategory,
  });
  
}


export async function deleteCategoryController(req, res) {
  const { id } = req.params;

  await deleteCategory(id);

  res.status(204).send();
}