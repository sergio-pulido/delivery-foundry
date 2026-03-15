import {
  checkInBooking,
  createBooking,
  listBookings,
} from "@/modules/booking/repository/booking.repository";

export function getBookings() {
  return listBookings();
}

export function createReservation(input: { entityId: string }) {
  return createBooking({
    entityId: input.entityId,
    entityName: "{{bookingEntityName}}",
    status: "reserved",
  });
}

export function markBookingCheckedIn(id: string) {
  return checkInBooking(id);
}
