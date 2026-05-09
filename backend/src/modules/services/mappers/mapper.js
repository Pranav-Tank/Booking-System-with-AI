export const mapService = (service) => ({
  id: service.id,
  name: service.name,
  description: service.description,
  imageUrl: service.imageUrl,
  price: service.price,
  originalPrice: service.originalPrice,
  rating: service.rating,
  reviewCount: service.reviewCount,
  location: service.location,
  distanceKm: service.distanceKm,
  isOpen: service.isOpen,
  category: service.category
    ? { id: service.category.id, name: service.category.name }
    : null,
});
