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

  res.status(201).send({
    success: true,
    message: "Event created successfully",
    data: result,
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const { search } = req.query;
  const result = await eventServices.getAllEventsFromDB(
    typeof search === "string" ? search : undefined,
  );
  res.status(200).send({
    success: true,
    message: "Events retrieved successfully",
    data: result ? result : [],
  });
};

const getSingleEvent = async (req: Request, res: Response) => {
  const result = await eventServices.getSingleEventFromBD(req.params.id);

  res.status(200).send({
    success: true,
    message: "Event retrieved successfully",
    data: result,
  });
};

const updateEvent = async (req: Request, res: Response) => {
  const { title, description, category, date, location, total_seats, price } =
    req.body;

  const result = await eventServices.updateEventIntoDB({
    decoded: req.user,
    eventId: req.params.id,
  });
  res.status(200).send({
    success: true,
    message: "Event updated successfully",
    data: result,
  });
};
export const eventControllers = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
};
