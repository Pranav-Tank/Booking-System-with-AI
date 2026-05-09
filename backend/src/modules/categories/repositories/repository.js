import { prisma } from "../../../db/prisma.js";

export const list = () => {
  return prisma.category.findMany({ orderBy: { name: "asc" } });
};

export const findById = (id) => {
  return prisma.category.findUnique({ where: { id: Number(id) } });
};

export const create = (data) => {
  return prisma.category.create({ data });
};

export const update = (id, data) => {
  return prisma.category.update({ where: { id: Number(id) }, data });
};

export const remove = (id) => {
  return prisma.category.delete({ where: { id: Number(id) } });
};
