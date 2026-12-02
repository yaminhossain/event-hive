import pool from "../../config/db";
import { Booking } from "./booking.interface";

const createBooking = async (
  payload: Pick<
    Booking,
    "event_id" | "attendee_id" | "tickets_booked" | "total_price" | "status"
  >,
) => {
  console.log("PAYLOAD: ", payload);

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

const findBookingsByUserId = async (userId: string) => {
  const result = await pool.query(
    `
      SELECT b.id, b.event_id, b.tickets_booked, b.total_price, b.status, b.created_at,
        e.title AS event_title,
        e.date AS event_date,
        e.location AS event_location
      FROM bookings b
      JOIN events e ON b.event_id = e.id
      WHERE b.attendee_id = $1
      ORDER BY b.created_at DESC
    `,
    [userId],
  );

  return result.rows;
};

export const bookingRepository = { createBooking, findBookingsByUserId };
