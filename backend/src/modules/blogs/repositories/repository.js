import { prisma } from "../../../db/prisma.js";

const buildWhere = ({ search }) => {
  if (!search) return {};
  return {
    OR: [
      { title: { contains: search, mode: "insensitive" } },
      { excerpt: { contains: search, mode: "insensitive" } },
      { author: { contains: search, mode: "insensitive" } },
    ],
  };
};

export const list = async ({ search, skip, take }) => {
  const where = buildWhere({ search });
  const [items, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      skip,
      take,
      orderBy: { publishedAt: "desc" },
    }),
    prisma.blogPost.count({ where }),
  ]);

  return { items, total };
};

export const findById = (id) => {
  return prisma.blogPost.findUnique({ where: { id: Number(id) } });
};

export const create = (data) => {
  return prisma.blogPost.create({ data });
};

export const update = (id, data) => {
  return prisma.blogPost.update({ where: { id: Number(id) }, data });
};

export const remove = (id) => {
  return prisma.blogPost.delete({ where: { id: Number(id) } });
};
