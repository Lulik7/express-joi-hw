import { HttpError } from "../errorHandler/HttpError.js";
import { userServiceEmbedded } from "./UserServiceEmbedded.js";
import { PostService } from "./PostService.js";
import { PostType } from "../model/post.ts";

export class PostServiceEmbedded implements PostService {
    private posts: PostType[] = [
        { id: "1", userId: "7", title: "First Post", text: "This is the first post" },
        { id: "2", userId: "7", title: "Second Post", text: "This is the second post" }
    ];

    getAllPosts(): PostType[] {
        return [...this.posts];
    }

    getPostById(postId: string): PostType {
        const post = this.posts.find(p => p.id === postId);
        if (!post) throw new HttpError(404, "Post not found");
        return post;
    }

    addPost(post: PostType): boolean {
        // Validate user exists
        if (!userServiceEmbedded.userExists(+post.userId)) {
            throw new HttpError(404, "User not found");
        }

        // Check if post already exists
        if (this.posts.find(p => p.id === post.id)) {
            throw new HttpError(409, "Post already exists");
        }

        this.posts.push(post);
        return true;
    }

    deletePost(postId: string): PostType {
        const index = this.posts.findIndex(p => p.id === postId);
        if (index === -1) throw new HttpError(404, "Post not found");
        
        return this.posts.splice(index, 1)[0];
    }

    getPostsByUserId(userId: string): PostType[] {
        // Validate user exists
        if (!userServiceEmbedded.userExists(+userId)) {
            throw new HttpError(404, "User not found");
        }
        
        return this.posts.filter(p => p.userId === userId);
    }

    getPostsByUsername(username: string): PostType[] {
        const user = userServiceEmbedded.getUserByUsername(username);
        if (!user) throw new HttpError(404, "User not found");
        
        return this.posts.filter(p => p.userId === user.id.toString());
    }
}

export const postServiceEmbedded = new PostServiceEmbedded();
