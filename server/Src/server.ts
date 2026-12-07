
import mongoose from "mongoose";

import app from "./app.ts";
import { env } from "./config/env.ts";

const startServer = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGO_URI);

    console.log("MongoDB Atlas connected successfully");

    const server = app.listen(env.PORT, () => {
      console.log(
        `Server running at http://localhost:${env.PORT}`
      );
    });

    const shutdown = async () => {
      console.log("Shutting down server...");

      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      });
    };

    process.on("SIGTERM", shutdown);
    process.on("SIGINT", shutdown);
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

void startServer();
