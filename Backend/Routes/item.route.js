import express, { Router } from "express";
import { isAuth } from "../Middlewares/isAuth.js";
import {
  addItem,
  deleteItem,
  editItem,
  getItemById,
} from "../Controllers/item.controllers.js";
import { upload } from "../Middlewares/Multer.js";

const itemRouter = express.Router();

itemRouter.post("/add-item", isAuth, upload.single("image"), addItem);
itemRouter.post("/edit-item/:itemId", isAuth, upload.single("image"), editItem);
itemRouter.get("/get-by-id/:itemId", isAuth, getItemById);
itemRouter.get("/delete/:itemId", isAuth, deleteItem);

export default itemRouter;
