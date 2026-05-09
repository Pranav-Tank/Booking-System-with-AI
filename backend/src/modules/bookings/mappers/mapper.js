export const mapBooking = (booking) => ({
  id: booking.id,
  customerName: booking.customerName,
  email: booking.email,
  phone: booking.phone,
  date: booking.date.toISOString(),
  timeSlot: booking.timeSlot,
  status: booking.status,
  totalPrice: booking.totalPrice,
  notes: booking.notes,
  service: booking.service
    ? {
        id: booking.service.id,
        name: booking.service.name,
        price: booking.service.price,
      }
    : null,
});
