import { Router } from "express";
import { eventController } from "../controllers/eventController";
import {
  validateEventBody,
  validateEventId,
} from "../validations/eventValidation";
import { requireUser } from "../middleware/requireUser";

export const eventRoutes = Router();

eventRoutes.get("/", eventController.getAll);

eventRoutes.get("/:id", validateEventId, eventController.getById);

eventRoutes.post("/", requireUser, validateEventBody, eventController.add);

eventRoutes.delete(
  "/:id",
  requireUser,
  validateEventId,
  eventController.remove,
);
