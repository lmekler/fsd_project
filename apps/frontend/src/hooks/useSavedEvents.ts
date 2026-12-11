import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@clerk/react";
import type { SavedEventWithDetails } from "../types/event";
import { savedEventsService } from "../services/savedEventsService";

export function useSavedEvents() {
  // Use Clerk's Auth
  const { isLoaded, isSignedIn, getToken } = useAuth();

  // Set States
  const [savedEvents, setSavedEvents] = useState<SavedEventWithDetails[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [categoryFilters, setCategoryFilters] = useState<string>("");

  useEffect(() => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      setSavedEvents([]);
      return;
    }

    async function load(): Promise<void> {
      const token: string | null = await getToken();

      if (!token) return;
      setSavedEvents(await savedEventsService.getByUser(token));
    }

    load().catch(console.error);
  }, [isLoaded, isSignedIn, getToken]);

  const filteredSavedEvents = savedEventsService.filterSavedEvents(
    savedEvents,
    searchTerm,
    categoryFilters,
  );

  const addSavedEvent = useCallback(
    async (eventId: number): Promise<void> => {
      try {
        const token: string | null = await getToken();
        if (!token) return;

        const saved: SavedEventWithDetails = await savedEventsService.add(
          token,
          eventId,
        );

        // Only adds new event if it's not already there
        setSavedEvents((prev) => {
          const alreadyInList = prev.some(
            (item) => item.savedEventId === saved.savedEventId,
          );

          if (alreadyInList) {
            return prev;
          }

          return [...prev, saved];
        });
      } catch (err) {
        console.error(err);
      }
    },
    [getToken],
  );

  const isSaved = useCallback(
    (eventId: number) => savedEvents.some((event) => event.eventId === eventId),
    [savedEvents],
  );

  const removeSavedEvent = useCallback(
    async (savedEventId: number): Promise<void> => {
      try {
        const token: string | null = await getToken();
        if (!token) return;

        await savedEventsService.remove(token, savedEventId);
        setSavedEvents((prev) =>
          prev.filter((item) => item.savedEventId !== savedEventId),
        );
      } catch (err) {
        console.error(err);
      }
    },
    [getToken],
  );

  return {
    isLoaded,
    isSignedIn,
    savedEvents,
    filteredSavedEvents,
    setSearchTerm,
    setCategoryFilters,
    addSavedEvent,
    isSaved,
    removeSavedEvent,
  };
}
