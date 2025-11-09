import Joi from "joi";

export const postSchema = Joi.object({
    id: Joi.string().required(),
    userId: Joi.string().required(),
    title: Joi.string().max(100).required(),
    text: Joi.string().max(1000).required()
});
