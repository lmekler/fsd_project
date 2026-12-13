import { getAuth } from "@clerk/express";
import type { Request } from "express";
import { AuthorizationError } from "../errors/errors";

export function getUserId(req: Request): string {
    const { isAuthenticated, userId } = getAuth(req);

    if (!isAuthenticated) throw new AuthorizationError("Authentication required.");

    return userId;
}