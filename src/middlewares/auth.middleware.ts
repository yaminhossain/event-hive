import { NextFunction, Response, Request } from "express";
import { Roles } from "../types/roles";
import jwt, { JwtPayload } from "jsonwebtoken";
import AppError from "../utils/AppError";
import config from "../config/env";
import pool from "../config/db";

const auth = (...roles: Roles[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    console.log("Accepted Role: ", roles);
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("invalid token", 401);
    }

    const token = authHeader?.split(" ")[1] as string;
    const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;
    console.log("Decoded Token: ", decoded);

    const result = await pool.query(
      `
        SELECT id, role 
        FROM users
        WHERE id = $1
        `,
      [decoded.id],
    );

    const user = result.rows[0];
    console.log(user);
    if (!user) {
      throw new AppError("user not found", 404);
    }

    // Forbidden
    if (roles.length && !roles.includes(user.role)) {
      throw new AppError(`caller is not an ${roles}`, 403);
    }
    req.user = decoded;
    next();
  };
};

export default auth;
