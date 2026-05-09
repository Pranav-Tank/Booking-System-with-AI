import { asyncHandler } from "../../../utils/asyncHandler.js";
import * as blogService from "../services/service.js";

export const listBlogs = asyncHandler(async (req, res) => {
  const result = await blogService.listBlogs(req.query);
  res.json(result);
});

export const getBlog = asyncHandler(async (req, res) => {
  const blog = await blogService.getBlogById(req.params.id);
  res.json(blog);
});

export const createBlog = asyncHandler(async (req, res) => {
  const blog = await blogService.createBlog(req.body);
  res.status(201).json(blog);
});

export const updateBlog = asyncHandler(async (req, res) => {
  const blog = await blogService.updateBlog(req.params.id, req.body);
  res.json(blog);
});

export const deleteBlog = asyncHandler(async (req, res) => {
  await blogService.deleteBlog(req.params.id);
  res.status(204).send();
});
