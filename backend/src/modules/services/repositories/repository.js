import { prisma } from "../../../db/prisma.js";

const buildWhere = ({ search, categoryId, minPrice, maxPrice, ratings }) => {
  const where = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { location: { contains: search, mode: "insensitive" } },
    ];
  }

  if (categoryId) {
    where.categoryId = Number(categoryId);
  }

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }

  if (ratings) {
    const ratingValues = ratings
      .split(",")
      .map(Number)
      .filter((r) => !isNaN(r));
    if (ratingValues.length > 0) {
      // Assuming rounding up/down or exact match? Exact match or range:
      // Typically if a user selects 4 stars it means 4.0 <= rating < 5.0 or just rounded
      // Prisma doesn't have math functions built-in to `where`, so we might need complex logic or just an `in` if it's stored as int
      // Assuming standard float ratings, a popular approach is to map it to gte/lt boundaries, but since they can select multiple, it gets tricky.
      // Easiest is to check if it's stored as an integer, or match rounded values.

      const ratingConditions = ratingValues.map((r) => ({
        rating: { gte: r - 0.5, lt: r + 0.5 },
      }));
      where.OR = where.OR
        ? [{ AND: [{ OR: where.OR }, { OR: ratingConditions }] }]
        : ratingConditions;
    }
  }

  return where;
};

const buildOrderBy = (sort) => {
  switch (sort) {
    case "price_desc":
      return { price: "desc" };
    case "rating_desc":
      return { rating: "desc" };
    case "newest":
      return { createdAt: "desc" };
    default:
      return { price: "asc" };
  }
};

export const list = async ({
  search,
  categoryId,
  minPrice,
  maxPrice,
  sort,
  skip,
  take,
}) => {
  const where = buildWhere({ search, categoryId, minPrice, maxPrice });
  const [items, total] = await Promise.all([
    prisma.service.findMany({
      where,
      skip,
      take,
      orderBy: buildOrderBy(sort),
      include: { category: true },
    }),
    prisma.service.count({ where }),
  ]);

  return { items, total };
};

export const listTop = (limit = 4) => {
  return prisma.service.findMany({
    take: limit,
    orderBy: { rating: "desc" },
    include: { category: true },
  });
};

export const findById = (id) => {
  return prisma.service.findUnique({
    where: { id: Number(id) },
    include: { category: true },
  });
};

export const create = (data) => {
  return prisma.service.create({ data, include: { category: true } });
};

export const update = (id, data) => {
  return prisma.service.update({
    where: { id: Number(id) },
    data,
    include: { category: true },
  });
};

export const remove = (id) => {
  return prisma.service.delete({ where: { id: Number(id) } });
};

export const getSlots = async (serviceId, date) => {
  const baseSlots = ["10:00 AM", "11:30 AM", "2:00 PM", "3:00 PM"];
  if (!date) {
    return baseSlots.map((slot) => ({ time: slot, available: true }));
  }

  const start = new Date(date);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  const bookings = await prisma.booking.findMany({
    where: {
      serviceId: Number(serviceId),
      date: { gte: start, lte: end },
    },
  });

  const bookedSlots = new Set(bookings.map((booking) => booking.timeSlot));

  return baseSlots.map((slot) => ({
    time: slot,
    available: !bookedSlots.has(slot),
  }));
};
