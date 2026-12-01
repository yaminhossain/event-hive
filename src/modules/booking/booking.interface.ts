import { Status } from "../../types/status";

export interface Booking {
  id: string;
  event_id: string;
  attendee_id: string;
  tickets_booked: number;
  total_price: string;
  status: Status.CANCELLED | Status.CONFIRMED;
  created_at: Date;
  updated_at: Date;
}
