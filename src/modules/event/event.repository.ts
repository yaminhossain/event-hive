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
      payload.organizer_id
    ],
  );

  return result.rows[0];
};

export const eventRepositories = { createEvent };
