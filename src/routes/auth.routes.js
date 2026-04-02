import { Router } from 'express'
import { AuthController } from '../controllers/auth.controller.js'

const router = Router()


router.get('/about', AuthController.about)
router.post('/signUp', AuthController.register)
router.post('/login', AuthController.login)

export default router