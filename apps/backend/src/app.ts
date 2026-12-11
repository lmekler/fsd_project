import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";

import corsOptions, { allowedOrigins } from "../config/cors";
import errorHandler from "./api/middleware/errorHandler";
import savedEventRoutes from "./api/routes/savedEventsRoutes";
import organizerRoutes from "./api/routes/organizerRoutes";

import { eventRoutes } from "./api/routes/eventRoutes";
import { clerkMiddleware } from "@clerk/express";

const app = express();

const frontendUrl = process.env.FRONTEND_URL;

if (!frontendUrl) {
  throw new Error("FRONTEND_URL is required");
}

// Logging
app.use(morgan("combined"));

// CORS
app.use(cors(corsOptions));

// Clerk
app.use(
  clerkMiddleware({
    authorizedParties: allowedOrigins.length
      ? allowedOrigins
      : ["http://localhost:5173"],
  }),
);

// JSON parser
app.use(express.json());

// Clerk Middleware
app.use(
    clerkMiddleware({
        authorizedParties: [frontendUrl]
    })
);

// Routes
app.use("/api/saved-events", savedEventRoutes);
app.use("/api/organizers", organizerRoutes);
app.use("/api/events", eventRoutes);

// Central error handler
app.use(errorHandler);

export default app;
