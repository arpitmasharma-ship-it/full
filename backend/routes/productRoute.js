import express from "express";
import {
  addproduct,
  listproduct,
  removeproduct,
  singleproduct
} from "../controllers/productController.js"; ////// yeha controller ki jagha controllers likh diya to mistake ho gai 

import upload from "../middleware/multer.js";

const router = express.Router();

router.post("/add",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 }
  ]),
  addproduct
);

// List products
router.get("/list", listproduct);
router.get("/single/:id", singleproduct);
router.delete("/remove/:id", removeproduct);

export default router;