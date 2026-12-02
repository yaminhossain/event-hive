import { Request, Response } from "express";
import { bookingServices } from "./booking.service";

const bookEvent = async (req: Request, res: Response) => {
  console.log(req.user)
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

export const bookingControllers = {
  bookEvent,
};
