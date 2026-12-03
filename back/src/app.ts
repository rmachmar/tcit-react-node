import express from "express";
import postRoutes from "./routes/postRoutes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(express.json());

// Routes
app.use("/api/posts", postRoutes);

// Global error handler
app.use(errorHandler);

export default app;
