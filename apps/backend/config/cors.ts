import { CorsOptions } from "cors";

// converts Origin to string
const toOrigin = (host?: string): string | undefined => host ? `https://${host}` : undefined;

// Defines origins allowed to call the API
export const allowedOrigins: string[] = [
    process.env.FRONTEND_URL,
    toOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL),
    toOrigin(process.env.VERCEL_BRANCH_URL),
    toOrigin(process.env.VERCEL_URL),
].filter((origin): origin is string => Boolean(origin));

const corsOptions: CorsOptions = {
    origin: function(origin, callback) {
        if(!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS restriction"), false);
        }
    },
    // allow specific headers, methods, and inclusion of credentials
    allowedHeaders:['Content-Type', 'Authorization'],
    methods: ["GET", "PUT", "POST", "DELETE", "OPTIONS"],
    credentials: true
}

export default corsOptions;