import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(process.cwd(), ".env") });

const keyConfirmation = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`ENV Key Not Found, Missing ${key}`);
  }
  return value;
};

const config = {
  port: process.env.PORT || 5000,
  databaseURL: keyConfirmation("DATABASE_URL"),
  jwtSecret: keyConfirmation("JWT_SECRET"),
  jwtExpiresIn: keyConfirmation("JWT_EXPIRES_IN"),
};

export default config;
