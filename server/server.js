import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { validateEnv } from "./config/env.js";

dotenv.config();

// Refuse to start with a broken configuration instead of failing later at runtime.
const { errors: envErrors, warnings: envWarnings } = validateEnv();
envWarnings.forEach((warning) => console.warn(`Config warning: ${warning}`));

if (envErrors.length > 0) {
    envErrors.forEach((error) => console.error(`Config error: ${error}`));
    process.exit(1);
}

const PORT = process.env.PORT || 5000;

// Import after dotenv.config(): app.js reads environment variables at import time.
const { default: app } = await import("./app.js");

// Connect to MongoDB, then start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Rigsmith server running on port ${PORT}`);
    });
};

startServer();