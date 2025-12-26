import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";

import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);

// Initialize Socket.io with the HTTP server
const io = connectToSocket(server); // Make sure connectToSocket returns the io instance

// Middleware
app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

// Routes
app.use("/api/v1/users", userRoutes);

// Start function to connect DB and server
const start = async () => {
  try {
    const connectionDb = await mongoose.connect(
      "mongodb+srv://PalakJain_db_user:PalakJain7879@cluster0.1jkyi0v.mongodb.net/"
    );

    console.log(`MongoDB connected at host: ${connectionDb.connection.host}`);

    server.listen(app.get("port"), () => {
      console.log(`Server listening on port ${app.get("port")}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

start();


