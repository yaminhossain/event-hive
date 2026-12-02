import pool from "../../config/db";
import { Booking } from "./booking.interface";

const createBooking = async (
  payload: Pick<
    Booking,
    "event_id" | "attendee_id" | "tickets_booked" | "total_price" | "status"
  >,
) => {
  console.log("PAYLOAD: ",payload);

  const result = await pool.query(
    `
      INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `,
    [
      payload.event_id,
      payload.attendee_id,
      payload.tickets_booked,
      payload.total_price,
      payload.status,
    ],
  );

  return result.rows[0];
};

export const bookingRepository = { createBooking };
