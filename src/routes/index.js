import { Router } from "express";
import doctorRouter from "./doctor.routes.js";
import patientRouter from "./patient.routes.js";
import authRouter from "./auth.routes.js";
import fileRouter from "./file.routes.js"

const router = Router()

router.use('/doctors', doctorRouter)
router.use('/patients', patientRouter)
router.use('/auth', authRouter)
router.use('/files', fileRouter)

export default router