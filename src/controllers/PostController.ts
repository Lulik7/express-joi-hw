import { Request, Response } from "express";
import { PostService } from "../service/PostService.js";
import { PostType } from "../model/post.js";
import { HttpError } from "../errorHandler/HttpError.js";
import { postServiceEmbedded } from "../service/PostServiceEmbedded.js";
import { postSchema } from "../joiSchemas/postSchema.js";

export class PostController {
    constructor(private postService: PostService) {}

    async getAllPosts(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const { postId } = req.query;
                
                if (postId) {
                    const post = this.postService.getPostById(postId as string);
                    res.status(200).json(post);
                } else {
                    const posts = this.postService.getAllPosts();
                    res.status(200).json(posts);
                }
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async addPost(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const post = req.body as PostType;
                
                const { error } = postSchema.validate(post);
                if (error) throw new HttpError(400, error.message);

                const result = this.postService.addPost(post);
                if (!result) throw new HttpError(500, "Failed to add post");

                res.status(201).send("Post successfully added");
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async deletePost(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const { postId } = req.query;
                if (!postId) throw new HttpError(400, "Post ID is required");

                const deletedPost = this.postService.deletePost(postId as string);
                res.status(200).json(deletedPost);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async getPostsByUser(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const { username } = req.query;
                if (!username) throw new HttpError(400, "Username is required");

                const posts = this.postService.getPostsByUsername(username as string);
                res.status(200).json(posts);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async getPostsByUserId(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const { userId } = req.params;
                if (!userId) throw new HttpError(400, "User ID is required");

                const posts = this.postService.getPostsByUserId(userId);
                res.status(200).json(posts);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }
}

export const postControllerEmbedded = new PostController(postServiceEmbedded);
