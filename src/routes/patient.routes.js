import { Router } from "express";
import { PatientController } from "../controllers/patient.controller.js";
import { verifyToken } from "../middlewares/auth.midleware.js";

const router = Router()

router.get('/', verifyToken, PatientController.findAll)
router.post('/', verifyToken, PatientController.create)

export default router