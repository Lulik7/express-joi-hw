import express, {Request, Response} from "express";
import {userControllerEmbedded as controller} from "../controllers/UserController.js";
import {postRouter} from "./postRouter.js";

export const userRouter = express.Router();

userRouter.use((req, res, next) => {
    console.log("Got request " + req.url);
    next();
})

///api/users
userRouter.get('/', (req, res, next) => {
    try {
        controller.getAllUsers(req, res);
    } catch (error) {
        next(error);
    }
})

userRouter.post('/', async (req, res, next) => {
    try {
        await controller.addUser(req, res);
    } catch (error) {
        next(error);
    }
})

userRouter.get('/byId', (req, res, next) => {
    try {
        controller.getUserById(req, res);
    } catch (error) {
        next(error);
    }
})

userRouter.delete('/', (req: Request, res: Response, next) => {
    try {
        controller.removeUser(req, res);
    } catch (error) {
        next(error);
    }
})

userRouter.patch('/', (req, res, next) => {
    try {
        controller.updateUser(req, res);
    } catch (error) {
        next(error);
    }
})

// Add posts child router
userRouter.use('/:userId/posts', postRouter);
