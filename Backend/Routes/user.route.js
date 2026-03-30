import express, { Router } from "express";
import { getCurrentUser } from "../Controllers/user.controllers.js";
import { isAuth } from "../Middlewares/isAuth.js";

const userRouter = express.Router();

userRouter.get("/current", isAuth, getCurrentUser);

export default userRouter;
