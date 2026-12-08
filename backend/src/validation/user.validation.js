import Joi from 'joi';

export const getUsersQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(5),
    name: Joi.string().trim().max(100).allow(''),
    email: Joi.string().trim().max(100).allow(''),
});

export const userIdParamSchema = Joi.object({
    id: Joi.number().integer().min(1).required(),
});
