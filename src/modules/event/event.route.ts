import { Router } from "express";
import { eventControllers } from "./event.controller";
import auth from "../../middlewares/auth.middleware";
import { Roles } from "../../types/roles";

const router = Router();

router.post("/", auth(Roles.ORGANIZER), eventControllers.createEvent);
router.get("/", eventControllers.getAllEvents);
router.get("/:id", eventControllers.getSingleEvent);
router.patch("/:id", auth(Roles.ORGANIZER), eventControllers.updateEvent);
router.delete("/:id", auth(Roles.ORGANIZER), eventControllers.deleteEvent);

export const eventRouter = router;
