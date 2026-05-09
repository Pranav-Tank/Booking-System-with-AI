import { prisma } from "../../../db/prisma.js";

const buildWhere = ({ status, serviceId, date }) => {
  const where = {};

  if (status) {
    where.status = status;
  }

  if (serviceId) {
    where.serviceId = Number(serviceId);
  }

  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);
    where.date = { gte: start, lte: end };
  }

  return where;
};

export const list = async ({ status, serviceId, date, skip, take }) => {
  const where = buildWhere({ status, serviceId, date });
  const [items, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: "desc" },
      include: { service: true },
    }),
    prisma.booking.count({ where }),
  ]);

  return { items, total };
};

export const findById = (id) => {
  return prisma.booking.findUnique({
    where: { id },
    include: { service: true },
  });
};

export const create = (data) => {
  return prisma.booking.create({ data, include: { service: true } });
};

export const update = (id, data) => {
  return prisma.booking.update({
    where: { id },
    data,
    include: { service: true },
  });
};

export const remove = (id) => {
  return prisma.booking.delete({ where: { id } });
};

export const findServiceById = (id) => {
  return prisma.service.findUnique({ where: { id: Number(id) } });
};
