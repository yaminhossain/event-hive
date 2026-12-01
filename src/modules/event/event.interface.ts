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
