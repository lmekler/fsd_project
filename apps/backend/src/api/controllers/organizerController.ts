import { Request, Response, NextFunction } from "express";
import type { CreateOrganizer, Organizer } from "@shared/types/organizer";
import { organizerService } from "../services/organizerService";
import { HTTP_STATUS } from "../constants/httpConstants";
import { getAuth } from "@clerk/express";

export async function getAll(
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const organizers: Organizer[] = await organizerService.getOrganizers();

        res.status(HTTP_STATUS.OK).json(organizers);
    } catch (error) {
        next(error);
    }
}

export async function add(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            res.status(401).json({
                message: "You must be logged in."
            });
            return
        }

        const organizer = req.body as CreateOrganizer;
        const newOrganizer: Organizer = 
            await organizerService.addOrganizer(organizer, userId);

        res.status(HTTP_STATUS.CREATED).json(newOrganizer);
    } catch (error) {
        next(error);
    }
}

export async function remove(
    req: Request,
    res: Response
): Promise<void> {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            res.status(401).json({
                message: "You must be logged in."
            });
        }

        const organizerId: number = Number(req.params.id);
        await organizerService.removeOrganizer(organizerId);

        res.status(HTTP_STATUS.NO_CONTENT).send();
    } catch (error) {
        res.status(400).json({
            message: error instanceof Error
                ? error.message
                : "Unable to delete organizer."
        }).send();
    }
}