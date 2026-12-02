import { Request, Response } from "express";
import { bookingServices } from "./booking.service";

const bookEvent = async (req: Request, res: Response) => {
  console.log(req.user);
  const { event_id, tickets_booked } = req.body ?? {};
  const payload = {
    event_id,
    tickets_booked,
    userId: req.user.id,
  };

  const result = await bookingServices.bookEventIntoDB(payload);
  res.status(201).send({
    success: true,
    message: "Tickets booked successfully",
    data: result,
  });
};

const getBookings = async (req: Request, res: Response) => {
  const result = await bookingServices.getBookingsFromDB(req.user.id);

  res.status(200).send({
    success: true,
    message: "Bookings retrieved successfully",
    data: result ? result : [],
  });
};

export const bookingControllers = {
  bookEvent,
  getBookings,
};
