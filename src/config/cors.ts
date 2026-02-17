import { config } from "./env";

const allowedOrigins = config.CORS_ORIGINS.split(",").map((s) => s.trim());

export const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type"],
};
