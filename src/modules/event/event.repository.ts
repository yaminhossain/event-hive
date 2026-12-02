import pool from "../../config/db";
import { Event, UpdateOperationPayloadType } from "./event.interface";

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

const updateEvent = async (
  payload: UpdateOperationPayloadType & {
    available_seats: string | number | undefined;
  },
) => {
  const result = await pool.query(
    `
      UPDATE events
      SET updated_at = NOW(),
      title = COALESCE($2, title),
      description = COALESCE($3, description),
      category = COALESCE($4, category),
      date = COALESCE($5, date),
      location = COALESCE($6, location),
      total_seats = COALESCE($7, total_seats),
      price = COALESCE($8, price),
      available_seats = COALESCE($9, available_seats)
      WHERE id = $1
      RETURNING *
    `,
    [
      payload.eventId,
      payload.updateData.title,
      payload.updateData.description,
      payload.updateData.category,
      payload.updateData.date,
      payload.updateData.location,
      payload.updateData.total_seats,
      payload.updateData.price,
      payload.available_seats,
    ],
  );

  return result.rows[0];
};

const deleteEvent = async (id: string) => {
  await pool.query(
    `
    DELETE FROM events 
    WHERE id = $1`,
    [id],
  );
};

export const eventRepositories = {
  createEvent,
  getAllEvents,
  getAllEventsByQueryParams,
  findEventById,
  updateEventAvailableSeats,
  addSeatsBack,
  updateEvent,
  deleteEvent,
};
