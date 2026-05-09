import { asyncHandler } from "../../../utils/asyncHandler.js";
import * as serviceService from "../services/service.js";

export const listServices = asyncHandler(async (req, res) => {
  const result = await serviceService.listServices(req.query);
  res.json(result);
});

export const listTopServices = asyncHandler(async (req, res) => {
  const result = await serviceService.listTopServices();
  res.json(result);
});

export const getService = asyncHandler(async (req, res) => {
  const service = await serviceService.getServiceById(req.params.id);
  res.json(service);
});

export const getServiceSlots = asyncHandler(async (req, res) => {
  const slots = await serviceService.getServiceSlots(req.params.id, req.query.date);
  res.json(slots);
});

export const createService = asyncHandler(async (req, res) => {
  const service = await serviceService.createService(req.body);
  res.status(201).json(service);
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await serviceService.updateService(req.params.id, req.body);
  res.json(service);
});

export const deleteService = asyncHandler(async (req, res) => {
  await serviceService.deleteService(req.params.id);
  res.status(204).send();
});
