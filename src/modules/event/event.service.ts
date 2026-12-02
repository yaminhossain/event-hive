import AppError from "../../utils/AppError";
import { isValidUUID } from "../../utils/isValidUUID";
import { Event } from "./event.interface";
import { eventRepositories } from "./event.repository";

const createEventIntoDB = async (
  payload: Omit<Event, "id" | "available_seats" | "created_at" | "updated_at">,
) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id,
  } = payload;

  // Validation Checking
  if (!title) {
    throw new AppError("validation failure", 400, [
      {
        field: "title",
        message: "title required",
      },
    ]);
  }

  if (!description) {
    throw new AppError("validation failure", 400, [
      {
        field: "description",
        message: "description required",
      },
    ]);
  }

  if (!category) {
    throw new AppError("validation failure", 400, [
      {
        field: "category",
        message: "category required",
      },
    ]);
  }

  if (!date) {
    throw new AppError("validation failure", 400, [
      {
        field: "date",
        message: "date required",
      },
    ]);
  }

  if (!location) {
    throw new AppError("validation failure", 400, [
      {
        field: "location",
        message: "location required",
      },
    ]);
  }

  if (!total_seats) {
    throw new AppError("validation failure", 400, [
      {
        field: "total_seats",
        message: "total_seats required",
      },
    ]);
  }

  if (typeof price !== "number" || Number(price) < 0) {
    throw new AppError("validation failure", 400, [
      {
        field: "price",
        message: "price must be 0 or greater",
      },
    ]);
  }

  const newPayload = {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id,
    available_seats: total_seats,
  };

  const result = await eventRepositories.createEvent(newPayload);

  return result;
};

const getAllEventsFromDB = async (search?: string) => {
  let result;
  if (search) {
    result = await eventRepositories.getAllEventsByQueryParams(search);
  } else {
    result = await eventRepositories.getAllEvents();
  }
  return result;
};

const getSingleEventFromBD = async (id: string | string[] | undefined) => {
  if (!isValidUUID(id)) {
    throw new AppError("Invalid id", 400, [
      { field: "id", message: "id must be a valid UUID" },
    ]);
  }

  const result = await eventRepositories.findEventById(id);
  if (!result) {
    throw new AppError("Event not found", 404);
  }

  const { organizer_name, organizer_email, created_at, updated_at, ...event } =
    result;

  return {
    ...event,
    organizer: {
      id: event.organizer_id,
      name: organizer_name,
      email: organizer_email,
    },
    created_at,
    updated_at,
  };
};

const updateEventIntoDB = async (payload) => {
  const event = await eventRepositories.findEventById(payload.eventId);
  if (event.organizer_id !== payload.decoded.id) {
    throw new AppError("access denied", 403);
  }

  return payload;
};

export const eventServices = {
  createEventIntoDB,
  getAllEventsFromDB,
  getSingleEventFromBD,
  updateEventIntoDB,
};
