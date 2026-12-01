import { Request, Response } from "express";

const createEvent = (req: Request, res: Response) => {
  const { title, description, category, date, location, total_seats, price } =
    req.body;
  res.status(200).send({
    success: true,
    message: "Event created successfully",
  });
};

export const eventControllers = {
  createEvent,
};
