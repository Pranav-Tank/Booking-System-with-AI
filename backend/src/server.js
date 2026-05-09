import "dotenv/config";
import app from "./app.js";
import { prisma } from "./db/prisma.js";

const port = process.env.PORT || 4000;

const start = async () => {
  try {
    await prisma.$connect();
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
};

start();
