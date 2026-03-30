import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./Routes/auth.route.js";
import cors from "cors";
import userRouter from "./Routes/user.route.js";
import shopRouter from "./Routes/shop.route.js";
import itemRouter from "./Routes/item.route.js";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/shop", shopRouter);
app.use("/api/item", itemRouter);

app.listen(PORT, () => {
  connectDb();
  console.log(`Server listening on port ${PORT}`);
});
