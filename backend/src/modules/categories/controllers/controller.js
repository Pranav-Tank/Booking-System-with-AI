import { asyncHandler } from "../../../utils/asyncHandler.js";
import * as categoryService from "../services/service.js";

export const listCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.listCategories();
  res.json(categories);
});

export const getCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.getCategoryById(req.params.id);
  res.json(category);
});

export const createCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  res.status(201).json(category);
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(req.params.id, req.body);
  res.json(category);
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  res.status(204).send();
});
