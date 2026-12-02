import pool from "../../config/db";
import { Event } from "./event.interface";

const createEvent = async (
  payload: Omit<
    Event,
    "id" | "available_seats" | "created_at" | "updated_at"
  > & { available_seats: number },
) => {
  const result = await pool.query(
    `
      INSERT INTO events(title, description, category, date, location, total_seats, price, available_seats, organizer_id)
      VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `,
    [
      payload.title,
      payload.description,
      payload.category,
      payload.date,
      payload.location,
      payload.total_seats,
      payload.price,
      payload.available_seats,
      payload.organizer_id,
    ],
  );

  return result.rows[0];
};

const getAllEvents = async () => {
  const result = await pool.query(`
      SELECT * FROM events
      ORDER BY created_at DESC
    `);

  return result.rows;
};

const getAllEventsByQueryParams = async (search: string) => {
  const result = await pool.query(
    `
      SELECT * FROM events
      WHERE title ILIKE $1 OR description ILIKE $1
    `,
    [`%${search}%`],
  );

  return result.rows;
};

const findEventById = async (id: string) => {
  const result = await pool.query(
    `
      SELECT e.*, u.name AS organizer_name,u.email AS organizer_email
      FROM events e
      JOIN users u ON e.organizer_id = u.id
      WHERE e.id = $1
    `,
    [id],
  );
  return result.rows[0];
};

const updateEventAvailableSeats = async (payload: {
  event_id: string;
  new_available_seats: string;
}) => {
  const result = await pool.query(
    `
      UPDATE events
      SET available_seats = $1,
      updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `,
    [payload.new_available_seats, payload.event_id],
  );
  return result.rows[0];
};

const addSeatsBack = async (eventId: string, tickets: number) => {
  const result = await pool.query(
    `
      UPDATE events
      SET available_seats = available_seats + $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `,
    [tickets, eventId],
  );

  return result.rows[0];
};

export const eventRepositories = {
  createEvent,
  getAllEvents,
  getAllEventsByQueryParams,
  findEventById,
  updateEventAvailableSeats,
  addSeatsBack,
};
