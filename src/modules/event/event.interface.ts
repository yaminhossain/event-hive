import { JwtPayload } from "jsonwebtoken";

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  total_seats: number;
  available_seats: number;
  price: string;
  organizer_id: string;
  created_at: Date;
  updated_at: Date;
}

export interface UpdateOperationPayloadType {
  updateData: Partial<
    Pick<
      Event,
      | "title"
      | "description"
      | "category"
      | "date"
      | "location"
      | "total_seats"
      | "price"
    >
  >;
  decoded: JwtPayload;
  eventId: string | string[] | undefined;
}
