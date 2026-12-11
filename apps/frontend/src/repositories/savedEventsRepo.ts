import type { SavedEventWithDetails } from "../types/event";
import { BASE_URL, readJson } from "./apiHandler";

function authHeader(token: string) {
  return { Authorization: `Bearer ${token}`};
}

export const savedEventsRepo = {
  async getByUser(token: string): Promise<SavedEventWithDetails[]> {
    const res: Response = await fetch(`${BASE_URL}/api/saved-events`, {
      headers: authHeader(token)
    });

    return readJson<SavedEventWithDetails[]>(res);
  },

  async add(token: string, eventId: number): Promise<SavedEventWithDetails> {
    const res: Response = await fetch(
      `${BASE_URL}/api/saved-events`,
      {
        method: "POST",
        headers: { ...authHeader(token), "Content-Type": "application/json" },
        body: JSON.stringify({ eventId }),
      },
    );

    return readJson<SavedEventWithDetails>(res);
  },

  async remove(token: string, savedEventId: number): Promise<void> {
    const res: Response = await fetch(
      `${BASE_URL}/api/saved-events/${savedEventId}`,
      {
        method: "DELETE",
        headers: authHeader(token)
      },
    );

    // Since 204 code is NO-CONTENT, we'll parse only when it fails
    if (!res.ok) {
      await readJson<never>(res);
    }
  },
};
