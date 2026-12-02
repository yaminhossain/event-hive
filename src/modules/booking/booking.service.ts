import { Status } from "../../types/status";
import AppError from "../../utils/AppError";
import { isEventPassed } from "../../utils/isEventPassed";
import { eventRepositories } from "../event/event.repository";
import { bookingRepository } from "./booking.repository";

const bookEventIntoDB = async (payload: {
  event_id: string;
  tickets_booked: string;
  userId: string;
}) => {
  if (!payload.event_id) {
    throw new AppError("validation failure", 400, [
      {
        field: "event_id",
        message: "event_id is required",
      },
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

  const updateAvailableSeatResult =
    await eventRepositories.updateEventAvailableSeats({
      event_id: event.id,
      new_available_seats: String(new_available_seats),
    });

  if (!updateAvailableSeatResult) {
    throw new AppError("available seat update failed", 409);
  }

  const bookingPayload = {
    event_id: String(event.id),
    attendee_id: payload.userId,
    tickets_booked: Number(payload.tickets_booked),
    total_price: String(total_price),
    status: Status.CONFIRMED,
  };

  const result = await bookingRepository.createBooking(bookingPayload);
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

export const bookingServices = {
  bookEventIntoDB,
  getBookingsFromDB,
};
