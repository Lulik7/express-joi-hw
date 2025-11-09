import {userServiceEmbedded} from "../service/UserServiceEmbedded.js";
import {UserService} from "../service/UserService.js";
import {User} from "../model/user.js";
import e, {Request, Response} from "express";
import {userSchema} from "../joiSchemas/userSchema.js";
import {HttpError} from "../errorHandler/HttpError.js";

export class UserController {
    constructor(private userService: UserService) {}

    async addUser(req: e.Request, res: e.Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const body = req.body;
                const {error} = userSchema.validate(body);
                if (error) throw new HttpError(400, error.message);
                
                const result = this.userService.addUser(body as User);
                if (!result) {
                    throw new HttpError(409, "User already exists");
                }
                
                res.status(201).send("User was successfully added");
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async getAllUsers(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const result = this.userService.getAllUsers();
                res.status(200).json(result);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async removeUser(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const id = req.query.userId;
                if (!id) throw new HttpError(400, "User ID is required");

                const removed = this.userService.removeUser(+id);
                if (!removed) throw new HttpError(404, `User with id ${id} not found`);
                
                res.status(200).json(removed);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async getUserById(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const {userId} = req.query;
                if (!userId) throw new HttpError(400, "User ID is required");

                const result = this.userService.getUserById(+userId);
                if (!result) throw new HttpError(404, `User with id ${userId} not found`);
                
                res.status(200).json(result);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    async updateUser(req: Request, res: Response): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                const {userId, newName} = req.query;
                if (!userId || !newName) throw new HttpError(400, "User ID and new name are required");

                const result = this.userService.updateUser(+userId, newName as string);
                if (!result) throw new HttpError(404, `User with id ${userId} not found`);
                
                res.status(200).send("User successfully updated");
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }
}

export const userControllerEmbedded = new UserController(userServiceEmbedded);