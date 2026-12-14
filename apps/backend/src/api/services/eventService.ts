import type { Event, NewEventInput } from "@shared/types/event";
import { eventRepository } from "../repositories/eventRepository";
import { userRepository } from "../repositories/userRepository";
import { toTitle } from "@shared/utils/stringUtils";

export const eventService = {
  async getEvents(): Promise<Event[]> {
    return eventRepository.getAll();
  },

  async getEventById(id: number): Promise<Event | null> {
    return eventRepository.getById(id);
  },

  async addEvent(input: NewEventInput, userId: string): Promise<Event> {
    const user = await userRepository.findOrCreate(userId);
    return eventRepository.add(
      {
        ...input,
        title: toTitle(input.title),
      },
      user.id,
    );
  },

  async removeEvent(id: number, userId: string): Promise<boolean> {
    const user = await userRepository.findOrCreate(userId);
    return eventRepository.remove(id, user.id);
  },
};
