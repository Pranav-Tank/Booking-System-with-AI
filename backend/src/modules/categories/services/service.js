import { categoryModel } from "../model.js";
import * as categoryRepository from "../repositories/repository.js";
import { mapCategory } from "../mappers/mapper.js";
import { slugify } from "../../../utils/slugify.js";

const pickFields = (payload) => {
  const data = {};
  categoryModel.fields.forEach((field) => {
    if (payload[field] !== undefined) {
      data[field] = payload[field];
    }
  });
  return data;
};

export const listCategories = async () => {
  const categories = await categoryRepository.list();
  return categories.map(mapCategory);
};

export const getCategoryById = async (id) => {
  const category = await categoryRepository.findById(id);
  if (!category) {
    throw { status: 404, message: "Category not found" };
  }
  return mapCategory(category);
};

export const createCategory = async (payload) => {
  const data = pickFields(payload);
  if (!data.slug) {
    data.slug = slugify(data.name);
  }
  const category = await categoryRepository.create(data);
  return mapCategory(category);
};

export const updateCategory = async (id, payload) => {
  const data = pickFields(payload);
  if (data.name && !data.slug) {
    data.slug = slugify(data.name);
  }
  const category = await categoryRepository.update(id, data);
  return mapCategory(category);
};

export const deleteCategory = async (id) => {
  await categoryRepository.remove(id);
};
