import pool from "../../config/db";
import { Status } from "../../types/status";
import AppError from "../../utils/AppError";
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

const findBookingById = async (id: string) => {
  const result = await pool.query(
    `
      SELECT * FROM bookings 
      WHERE id = $1`,
    [id],
  );
  return result.rows[0];
};

const cancelBooking = async (bookingId: string) => {
  const result = await pool.query(
    `
      UPDATE bookings
      SET status = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `,
    [Status.CANCELLED, bookingId],
  );
  return result.rows[0];
};

const getSoldTicketsByEventId = async (eventId: string): Promise<number> => {
  const result = await pool.query(
    `
      SELECT COALESCE(SUM(tickets_booked), 0) AS sold
      FROM bookings
      WHERE event_id = $1 AND status = 'confirmed'
    `,
    [eventId],
  );

  return Number(result.rows[0].sold);
};

const checkConfirmBookingStatus = async (eventId: string): Promise<boolean> => {
  const result = await pool.query(
    `
      SELECT 1 FROM bookings 
      WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`,
    [eventId],
  );
  return result.rows.length > 0;
};

export const bookingRepository = {
  createBooking,
  findBookingsByUserId,
  findBookingById,
  cancelBooking,
  getSoldTicketsByEventId,
  checkConfirmBookingStatus,
};
