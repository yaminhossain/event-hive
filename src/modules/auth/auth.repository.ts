import pool from "../../config/db";
import { User } from "./auth.interface";

const findUserByEmail = async (email: string) => {
  const result = await pool.query(
    `
      SELECT * FROM users
      WHERE email = $1
    `,
    [email],
  );
  return result.rows[0];
};

const createNewUser = async (
  payload: Omit<User, "id" | "created_at" | "updated_at">,
) => {
  const result = await pool.query(
    `
      INSERT INTO users(name, email, password, role)
      VALUES($1, $2, $3, COALESCE($4, 'attendee'))
      RETURNING id, name, email, role, created_at, updated_at
    `,
    [payload.name, payload.email, payload.password, payload.role],
  );

  return result.rows[0];
};

export const authRepositories = { findUserByEmail, createNewUser };
