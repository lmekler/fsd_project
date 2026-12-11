import type { Location } from "./event";

export interface Organizer {
  id: number;
  name: string;
  description: string;
  website: string;
  email?: string;
  phone: string;
  image: string;
  locationId: number;
  location: Location;
  userId?: string | null;
}

export type CreateOrganizer = Omit<
  Organizer,
  "id" | "locationId" | "location" | "userId"
> & {
  location: Omit<Location, "id">;
};
