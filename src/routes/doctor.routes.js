import { Router } from "express";
import { DoctorController } from "../controllers/doctor.controller.js";
import { verifyToken } from "../middlewares/auth.midleware.js";

const router = Router()

router.get('/', verifyToken, DoctorController.findAll)
router.post('/', verifyToken, DoctorController.create)

export default router