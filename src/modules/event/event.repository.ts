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
export const eventRepositories = {
  createEvent,
  getAllEvents,
  getAllEventsByQueryParams,
};
