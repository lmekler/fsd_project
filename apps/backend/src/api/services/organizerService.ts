import type { CreateOrganizer, Organizer } from "@shared/types/organizer";
import { organizerRepository } from "../repositories/organizerRepository";
import { userRepository } from "../repositories/userRepository";

export const organizerService = {
    async getOrganizers(): Promise<Organizer[]> {
        return organizerRepository.getAll();
    },

    async addOrganizer(
        input: CreateOrganizer,
        userId: string,
    ): Promise<Organizer> {
        const user = await userRepository.findOrCreate(userId);

        return organizerRepository.add(input, user.id);
    },

    async removeOrganizer(id: number): Promise<boolean> {
        return await organizerRepository.remove(id);
    },
};
