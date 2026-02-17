import express from "express";
import cors from "cors";
import path from "path";
import { corsOptions } from "./config/cors";
import cookieParser from "cookie-parser";
import routes from "./routes";
import { errorHandler } from "./middlewares";
import { config } from "./config/env";

const app = express();

app.use(cookieParser());
app.use(cors(corsOptions));
app.use(express.json());
if (config.STORAGE_DRIVER === "fs") {
    const uploadDir = path.join(__dirname, "..", config.UPLOAD_DIR || "uploads");
    app.use("/uploads", express.static(uploadDir));
}
app.use("/assets", express.static(path.join(__dirname, "..", "assets")));
app.use("/api/v1", routes);
app.use(errorHandler);

// Simple route
app.get("/", (req, res) => {
    res.status(200).json({ message: "E-commerce API is running 🚀" });
});

export default app;
