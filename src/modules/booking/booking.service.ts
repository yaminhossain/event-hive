import { Status } from "../../types/status";
import AppError from "../../utils/AppError";
import { isEventPassed } from "../../utils/isEventPassed";
import { isValidUUID } from "../../utils/isValidUUID";
import { eventRepositories } from "../event/event.repository";
import { bookingRepository } from "./booking.repository";

const bookEventIntoDB = async (payload: {
  event_id: string;
  tickets_booked: string;
  userId: string;
}) => {
  if (!isValidUUID(payload.event_id)) {
    throw new AppError("Invalid booking id", 400, [
      { field: "id", message: "id must be a valid UUID" },
    ]);
  }

  if (!payload.tickets_booked) {
    throw new AppError("validation failure", 400, [
      {
        field: "tickets_booked",
        message: "tickets_booked is required",
      },
    ]);
  }

  const event = await eventRepositories.findEventById(payload.event_id);
  if (!event) {
    throw new AppError("event does not exist", 404);
  }

  if (event.organizer_id === payload.userId) {
    throw new AppError("organizers cannot book their own events", 403);
  }

  if (isEventPassed(event.date)) {
    throw new AppError("event has already passed", 400);
  }

  if (event.available_seats < payload.tickets_booked) {
    throw new AppError("sold Out / insufficient seats", 400);
  }

  
  const total_price = Number(event.price) * Number(payload.tickets_booked);

  const new_available_seats =
    Number(event.available_seats) - Number(payload.tickets_booked);
  console.log("new available seat:", new_available_seats);

  const bookingPayload = {
    event_id: String(event.id),
    attendee_id: payload.userId,
    tickets_booked: Number(payload.tickets_booked),
    total_price: String(total_price),
    status: Status.CONFIRMED,
  };

  const result = await bookingRepository.createBooking(bookingPayload);
  const updateAvailableSeatResult =
    await eventRepositories.updateEventAvailableSeats({
      event_id: event.id,
      new_available_seats: String(new_available_seats),
    });

  if (!updateAvailableSeatResult) {
    throw new AppError("available seat update failed", 409);
  }
  return result;
};

const getBookingsFromDB = async (userId: string) => {
  const rows = await bookingRepository.findBookingsByUserId(userId);

  return rows.map((row) => ({
    id: row.id,
    event: {
      id: row.event_id,
      title: row.event_title,
      date: row.event_date,
      location: row.event_location,
    },
    tickets_booked: row.tickets_booked,
    total_price: row.total_price,
    status: row.status,
    created_at: row.created_at,
  }));
};

const cancelBookingFromDB = async (id: unknown, userId: string) => {
  if (!isValidUUID(id)) {
    throw new AppError("Invalid booking id", 400, [
      { field: "id", message: "id must be a valid UUID" },
    ]);
  }

  const booking = await bookingRepository.findBookingById(id);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.attendee_id !== userId) {
    throw new AppError("Booking cancellation not allowed", 403);
  }

  if (booking.status === Status.CANCELLED) {
    throw new AppError("Booking is already cancelled", 409);
  }

  const event = await eventRepositories.findEventById(booking.event_id);
  if (isEventPassed(event.date)) {
    throw new AppError(
      "A booking cannot be cancelled after the event has started",
      400,
    );
  }

  const result = await bookingRepository.cancelBooking(booking.id);
  const seatBackSuccessful = await eventRepositories.addSeatsBack(
    booking.event_id,
    booking.tickets_booked,
  );
  console.log("Update seat:", seatBackSuccessful);
  if (!seatBackSuccessful) {
    throw new AppError("Event seat update was not successful", 409);
  }

  return result;
};

export const bookingServices = {
  bookEventIntoDB,
  getBookingsFromDB,
  cancelBookingFromDB,
};
