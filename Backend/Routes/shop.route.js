import express, { Router } from "express";
import { isAuth } from "../Middlewares/isAuth.js";
import {
  createEditShop,
  getMyShop,
  getShopByCity,
} from "../Controllers/shop.controllers.js";
import { upload } from "../Middlewares/Multer.js";

const shopRouter = express.Router();

shopRouter.post("/create-edit", isAuth, upload.single("image"), createEditShop);
shopRouter.get("/get-my", isAuth, getMyShop);
shopRouter.get("/get-by-city/:city", isAuth, getShopByCity);

export default shopRouter;
