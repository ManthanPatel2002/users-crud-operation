import { Router } from 'express'
import { getUser, getUsers } from '../controllers/user.controller.js'
import validate from '../middlewaeres/validation.middleware.js'
import { getUsersQuerySchema, userIdParamSchema } from '../validation/user.validation.js'

const router = Router()

router.get('/', validate(getUsersQuerySchema, 'query'), getUsers);

router.get('/:id', validate(userIdParamSchema, 'params'), getUser);

export default router
