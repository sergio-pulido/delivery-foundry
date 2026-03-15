export type BookingRecord = {
  id: string;
  entityName: string;
  entityId: string;
  status: "reserved" | "checked_in";
};

const bookingStore: BookingRecord[] = [];

export function listBookings() {
  return bookingStore;
}

export function createBooking(input: Omit<BookingRecord, "id">) {
  const record: BookingRecord = {
    id: crypto.randomUUID(),
    ...input,
  };

  bookingStore.push(record);
  return record;
}

export function checkInBooking(id: string) {
  const booking = bookingStore.find((item) => item.id === id);

  if (!booking) return null;

  booking.status = "checked_in";
  return booking;
}
