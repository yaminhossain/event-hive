import { Request, Response } from "express";
import { eventServices } from "./event.service";

const createEvent = async (req: Request, res: Response) => {
  const { title, description, category, date, location, total_seats, price } =
    req.body;
  const result = await eventServices.createEventIntoDB({
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id: req.user.id,
  });

  res.status(200).send({
    success: true,
    message: "Event created successfully",
    data: result,
  });
};

export const eventControllers = {
  createEvent,
};
