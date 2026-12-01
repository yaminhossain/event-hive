import { Roles } from "../../types/roles";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Roles.ATTENDEE | Roles.ORGANIZER;
  created_at: Date;
  updated_at: Date;
}
