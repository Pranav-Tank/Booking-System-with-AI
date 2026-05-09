import { getPagination } from "../../../utils/pagination.js";
import { blogModel } from "../model.js";
import * as blogRepository from "../repositories/repository.js";
import { mapBlog } from "../mappers/mapper.js";

const pickFields = (payload) => {
  const data = {};
  blogModel.fields.forEach((field) => {
    if (payload[field] !== undefined) {
      data[field] = payload[field];
    }
  });
  return data;
};

export const listBlogs = async (query) => {
  const { skip, take, page, limit } = getPagination(query);
  const result = await blogRepository.list({
    search: query.search,
    skip,
    take,
  });

  return {
    items: result.items.map(mapBlog),
    total: result.total,
    page,
    limit,
  };
};

export const getBlogById = async (id) => {
  const blog = await blogRepository.findById(id);
  if (!blog) {
    throw { status: 404, message: "Blog post not found" };
  }
  return mapBlog(blog);
};

export const createBlog = async (payload) => {
  const data = pickFields(payload);
  const blog = await blogRepository.create({
    ...data,
    publishedAt: new Date(data.publishedAt),
  });
  return mapBlog(blog);
};

export const updateBlog = async (id, payload) => {
  const data = pickFields(payload);
  if (data.publishedAt) {
    data.publishedAt = new Date(data.publishedAt);
  }
  const blog = await blogRepository.update(id, data);
  return mapBlog(blog);
};

export const deleteBlog = async (id) => {
  await blogRepository.remove(id);
};
