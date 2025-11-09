import { PostType } from "../model/post.js";

export interface PostService {
    getAllPosts(): PostType[];
    getPostById(postId: string): PostType;
    addPost(post: PostType): boolean;
    deletePost(postId: string): PostType;
    getPostsByUserId(userId: string): PostType[];
    getPostsByUsername(username: string): PostType[];
}
