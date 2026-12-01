import config from "../../config/env";
import { Roles } from "../../types/roles";
import AppError from "../../utils/AppError";
import { User } from "./auth.interface";
import { authRepositories } from "./auth.repository";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";

const signUpUserIntoDB = async (
  payload: Omit<User, "id" | "created_at" | "updated_at">,
) => {
  const isEmailExists = await authRepositories.findUserByEmail(payload.email);

  //Validation Error
  if (!payload.name) {
    throw new AppError("validation failure", 400, [
      {
        field: "name",
        message: "name must exist",
      },
    ]);
  }

  if (!payload.email) {
    throw new AppError("validation failure", 400, [
      {
        field: "email",
        message: "email must exist",
      },
    ]);
  }

  if (!payload.password) {
    throw new AppError("validation failure", 400, [
      {
        field: "password",
        message: "password must exist",
      },
    ]);
  }

  if (payload.role !== Roles.ATTENDEE && payload.role !== Roles.ORGANIZER) {
    throw new AppError("validation failure", 400, [
      {
        field: "role",
        message: "role must be attendee or organizer",
      },
    ]);
  }

  // email validation
  if (isEmailExists) {
    throw new AppError("email already registered", 409, [
      {
        field: "email",
        message: "email must be unique",
      },
    ]);
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);
  const userPayload = {
    name: payload.name,
    email: payload.email,
    password: hashedPassword,
    role: payload.role,
  };
  const result = await authRepositories.createNewUser(userPayload);
  return result;
};

const logInUserIntoDB = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  if (!email) {
    throw new AppError("validation failure", 400, [
      {
        field: email,
        message: "email required",
      },
    ]);
  }

  if (!password) {
    throw new AppError("validation failure", 400, [
      {
        field: password,
        message: "password required",
      },
    ]);
  }
  const user = await authRepositories.findUserByEmail(email);

  if (!user) {
    throw new AppError("invalid email or password", 401, [
      { field: "email", message: "email not exist" },
    ]);
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    throw new AppError("invalid email or password", 401, [
      { field: "password", message: "password did not match" },
    ]);
  }

  const tokenPayload = { id: user.id, role: user.role };
  const token = jwt.sign(tokenPayload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"],
  });

  const result = {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
  return result;
};

export const authServices = { signUpUserIntoDB, logInUserIntoDB };
