import { useState, useEffect } from "react";
import type { CreateOrganizer, Organizer } from "@shared/types/organizer";
import { organizerService } from "../services/organizerService";
import { useAuth } from "@clerk/react"; 

export function useOrganizer() {
    const [organizers, setOrganizers] = useState<Organizer[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [errors, setErrors] = useState<string | null>(null);

    const { getToken, userId } = useAuth();

    useEffect(() => {
        let ignore = false;

        async function loadOrganizers() {
        try {
            const organizers =
                await organizerService.getOrganizers();

            if (!ignore) {
                setOrganizers(organizers);
            }
        } catch {
            if (!ignore) {
                setErrors("Unable to load organizers.");
            }
        } finally {
            if (!ignore) {
                setLoading(false);
            }
        }
        }

        loadOrganizers();

        return () => {
            ignore = true;
        };
    }, []);

    async function addOrganizer(
        input: CreateOrganizer
    ): Promise<boolean> {
        setErrors(null);

        try {
            const token = await getToken(); 
            
            if (!token) { 
                throw new Error("You must be logged in."); 
            }

            const organizer =
                await organizerService.addOrganizer(input, token);

            setOrganizers((current) => [
                ...current,
                organizer
            ]);

            return true;
        } catch (error) {
            setErrors(
                error instanceof Error
                ? error.message
                : "Unable to add organizer.",
            );

            return false;
        }
    }

    async function removeOrganizer(
        id: number
    ): Promise<boolean> {
        setErrors(null);

        try {
            const token = await getToken(); 
            
            if (!token) { 
                throw new Error("You must be logged in."); 
            }
            
            await organizerService.removeOrganizer(id, token);

            setOrganizers((current) =>
                current.filter(
                    (organizer) => organizer.id !== id,
                ),
            );

            return true;
        } catch (error) {
            setErrors(
                error instanceof Error
                ? error.message
                : "Unable to remove organizer.",
            );

            return false;
        }
    }

    return {
        organizers,
        loading,
        errors,
        addOrganizer,
        removeOrganizer
    }
}