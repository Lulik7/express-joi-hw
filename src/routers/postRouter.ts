import express from "express";
import { postControllerEmbedded as controller } from "../controllers/PostController.js";

export const postRouter = express.Router();

postRouter.use((req, res, next) => {
    console.log("Posts router - Got request " + req.url);
    next();
});

// GET /api/posts - get all posts or get post by ID
postRouter.get('/', (req, res, next) => {
    try {
        controller.getAllPosts(req, res);
    } catch (error) {
        next(error);
    }
});

// POST /api/posts - add new post
postRouter.post('/', (req, res, next) => {
    try {
        controller.addPost(req, res);
    } catch (error) {
        next(error);
    }
});

// DELETE /api/posts?postId={id} - delete post
postRouter.delete('/', (req, res, next) => {
    try {
        controller.deletePost(req, res);
    } catch (error) {
        next(error);
    }
});

// GET /api/posts/user?username={name} - get posts by username
postRouter.get('/user', (req, res, next) => {
    try {
        controller.getPostsByUser(req, res);
    } catch (error) {
        next(error);
    }
});

// GET /api/users/:userId/posts - get posts by user ID (nested route)
postRouter.get('/', (req, res, next) => {
    try {
        controller.getPostsByUserId(req, res);
    } catch (error) {
        next(error);
    }
});
