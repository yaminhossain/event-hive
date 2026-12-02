import { Router } from "express";
import { bookingControllers } from "./booking.controller";
import auth from "../../middlewares/auth.middleware";
import { Roles } from "../../types/roles";

const router = Router();
router.post(
  "/",
  auth(Roles.ATTENDEE, Roles.ORGANIZER),
  bookingControllers.bookEvent,
);

router.get(
  "/",
  auth(Roles.ATTENDEE, Roles.ORGANIZER),
  bookingControllers.getBookings,
);

router.patch("/:id/cancel", auth(), bookingControllers.cancelBooking);
export const bookingRouter = router;
