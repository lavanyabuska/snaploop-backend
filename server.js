import express from "express";
import helmet from "helmet";

import logger from "./middleware/logger.js";
import userRoutes from "./routes/users.js";

const app = express();

app.use(express.json());

app.use(helmet());

app.use(logger);

app.use("/users", userRoutes);

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});