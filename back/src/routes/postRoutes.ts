import { Router } from "express";
import {
  GetPosts,
  CreatePost,
  DeletePost,
} from "../controllers/postController";

const router = Router();

router.get("/", GetPosts);
router.post("/", CreatePost);
router.delete("/:id", DeletePost);

export default router;
