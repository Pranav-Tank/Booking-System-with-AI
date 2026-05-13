export const getServiceDurationMinutes = (service) => {
  if (typeof service?.durationMinutes === "number" && service.durationMinutes > 0) {
    return service.durationMinutes;
  }

  const bucket = Number(service?.id || 0) % 4;
  const fallback = [30, 45, 60, 90];
  return fallback[bucket];
};

export const formatDuration = (minutes) => `${minutes} mins`;
