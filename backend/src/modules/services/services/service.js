import { getPagination } from "../../../utils/pagination.js";
import { serviceModel } from "../model.js";
import * as serviceRepository from "../repositories/repository.js";
import { mapService } from "../mappers/mapper.js";

const pickFields = (payload) => {
  const data = {};
  serviceModel.fields.forEach((field) => {
    if (payload[field] !== undefined) {
      data[field] = payload[field];
    }
  });
  return data;
};

export const listServices = async (query) => {
  const { skip, take, page, limit } = getPagination(query);
  const result = await serviceRepository.list({
    search: query.search,
    categoryId: query.categoryId,
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    sort: query.sort,
    skip,
    take,
  });

  return {
    items: result.items.map(mapService),
    total: result.total,
    page,
    limit,
  };
};

export const listTopServices = async () => {
  const services = await serviceRepository.listTop(4);
  return services.map(mapService);
};

export const getServiceById = async (id) => {
  const service = await serviceRepository.findById(id);
  if (!service) {
    throw { status: 404, message: "Service not found" };
  }
  return mapService(service);
};

export const getServiceSlots = async (id, date) => {
  const target = await serviceRepository.findById(id);
  if (!target) {
    throw { status: 404, message: "Service not found" };
  }
  return serviceRepository.getSlots(id, date);
};

export const createService = async (payload) => {
  const data = pickFields(payload);
  const service = await serviceRepository.create(data);
  return mapService(service);
};

export const updateService = async (id, payload) => {
  const data = pickFields(payload);
  const service = await serviceRepository.update(id, data);
  return mapService(service);
};

export const deleteService = async (id) => {
  await serviceRepository.remove(id);
};
