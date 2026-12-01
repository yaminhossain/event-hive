import { Request, Response } from "express";
import { Roles } from "../../types/roles";
import { authServices } from "./auth.service";

const singUpUser = async (req: Request, res: Response) => {
  const { name, email, password, role = Roles.ATTENDEE } = req.body;
  const result = await authServices.signUpUserIntoDB({
    name,
    email,
    password,
    role,
  });

  res.status(201).send({
    success: true,
    message: "User registered successfully",
    data: result,
  });
};

const logInUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await authServices.logInUserIntoDB({ email, password });
  res.status(200).send({
    success: true,
    message: "Login successful",
    data: result,
  });
};

export const authControllers = { singUpUser, logInUser };
