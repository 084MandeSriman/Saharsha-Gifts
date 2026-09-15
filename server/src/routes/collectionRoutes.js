import { Router } from "express";
import { listCollections, getCollectionProducts } from "../controllers/collectionController.js";

const router = Router();
router.get("/collections", listCollections);
router.get("/collections/:slug/products", getCollectionProducts);
export default router;
