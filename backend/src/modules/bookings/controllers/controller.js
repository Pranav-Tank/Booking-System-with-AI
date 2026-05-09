import { asyncHandler } from "../../../utils/asyncHandler.js";
import * as bookingService from "../services/service.js";

export const listBookings = asyncHandler(async (req, res) => {
  const result = await bookingService.listBookings(req.query);
  res.json(result);
});

export const getBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.getBookingById(req.params.id);
  res.json(booking);
});

export const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(req.body);
  res.status(201).json(booking);
});

export const updateBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.updateBooking(req.params.id, req.body);
  res.json(booking);
});

export const updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await bookingService.updateBookingStatus(
    req.params.id,
    req.body.status
  );
  res.json(booking);
});

export const deleteBooking = asyncHandler(async (req, res) => {
  await bookingService.deleteBooking(req.params.id);
  res.status(204).send();
});
