import { getPagination } from "../../../utils/pagination.js";
import { bookingModel } from "../model.js";
import * as bookingRepository from "../repositories/repository.js";
import { mapBooking } from "../mappers/mapper.js";

const pickFields = (payload) => {
  const data = {};
  bookingModel.fields.forEach((field) => {
    if (payload[field] !== undefined) {
      data[field] = payload[field];
    }
  });
  return data;
};

export const listBookings = async (query) => {
  const { skip, take, page, limit } = getPagination(query);
  const result = await bookingRepository.list({
    status: query.status,
    serviceId: query.serviceId,
    date: query.date,
    skip,
    take,
  });

  return {
    items: result.items.map(mapBooking),
    total: result.total,
    page,
    limit,
  };
};

export const getBookingById = async (id) => {
  const booking = await bookingRepository.findById(id);
  if (!booking) {
    throw { status: 404, message: "Booking not found" };
  }
  return mapBooking(booking);
};

export const createBooking = async (payload) => {
  const data = pickFields(payload);
  const service = await bookingRepository.findServiceById(data.serviceId);
  if (!service) {
    throw { status: 404, message: "Service not found" };
  }
  const booking = await bookingRepository.create({
    ...data,
    date: new Date(data.date),
  });
  return mapBooking(booking);
};

export const updateBooking = async (id, payload) => {
  const data = pickFields(payload);
  if (data.date) {
    data.date = new Date(data.date);
  }
  const booking = await bookingRepository.update(id, data);
  return mapBooking(booking);
};

export const updateBookingStatus = async (id, status) => {
  if (!bookingModel.statuses.includes(status)) {
    throw { status: 400, message: "Invalid status" };
  }
  const booking = await bookingRepository.update(id, { status });
  return mapBooking(booking);
};

export const deleteBooking = async (id) => {
  await bookingRepository.remove(id);
};
