import { Router } from "express";
import { eventControllers } from "./event.controller";
import auth from "../../middlewares/auth.middleware";
import { Roles } from "../../types/roles";

const router = Router();

router.post("/", auth(Roles.ORGANIZER), eventControllers.createEvent);

export const eventRouter = router;
