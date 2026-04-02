import { DoctorService } from "../services/server/Doctor.service.js"

export class DoctorController {
    static async findAll(_req, res) {
        try {
            const data = await DoctorService.findAll()
            res.status(200).json({
                message: 'Doctores encontrados con éxito',
                statusCode: 200,
                data
            })
        } catch (error) {
            res.status(500).json({
                message: 'Error al obtener los doctores',
                statusCode: 500,
                error: error.message
            })
        }
    }

    static async create(req, res) {
        try {
            const data = await DoctorService.create(req.body)
            res.status(201).json({
                message: 'Médico registrado con éxito',
                statusCode: 201,
                data
            })
        } catch (error) {
            res.status(500).json({
                message: 'Error al registrar el médico',
                statusCode: 500,
                error: error.message
            })
        }
    }
}
