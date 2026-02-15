import express from "express";
import userRoutes from "./routes/userRoutes";
import { loggerMiddleware } from "./middleware/loggerMiddleware";
import { errorMiddleware } from "./middleware/errorMiddleware";
import commentRoutes from "./routes/commentRoutes";
import movieRoutes from "./routes/movieRoutes";
import theaterRoutes from "./routes/theaterRoutes";
import menuRoutes from "./routes/menuRoutes";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use("/users", userRoutes);
app.use("/comments", commentRoutes);
app.use("/movies", movieRoutes);
app.use("/theaters", theaterRoutes);
app.use("/menus", menuRoutes);

app.use(errorMiddleware);

export default app;
