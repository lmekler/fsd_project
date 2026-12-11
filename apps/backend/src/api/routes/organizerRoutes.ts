import { Router } from "express";
import * as organizerController from "../controllers/organizerController";
import { validateOrganizer, validateOrganizerId } from "../validations/organizerValidation";
import { requireUser } from "../middleware/requireUser";

const router = Router();

router.get(
    "/",
    organizerController.getAll
)

router.post(
    "/",
    requireUser,
    validateOrganizer,
    organizerController.add
);

router.delete(
    "/:id",
    requireUser,
    validateOrganizerId,
    organizerController.remove
)

export default router;
