import express from "express";
import { createPost, deletePost, getPostById } from "../controllers/postController.js";

const postRouter = express.Router();

postRouter.post('/:userId/create', createPost);
postRouter.delete('/delete/:postId', deletePost)
postRouter.get('/:postId', getPostById)

export default  postRouter;