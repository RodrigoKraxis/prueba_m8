import { PatientService } from "../services/server/Patient.service.js"

export class PatientController {
    static async findAll(_req, res) {
        try {
            const data = await PatientService.findAll()
            res.status(200).json({
                message: 'Pacientes encontrados con éxito',
                statusCode: 200,
                data
            })
        } catch (error) {
            res.status(500).json({
                message: 'Error al obtener los pacientes',
                statusCode: 500,
                error: error.message
            })
        }
    }

    static async create(req, res) {
        try {
            const data = await PatientService.create(req.body)
            res.status(201).json({
                message: 'Paciente registrado con éxito',
                statusCode: 201,
                data
            })
        } catch (error) {
            res.status(500).json({
                message: 'Error al registrar el paciente',
                statusCode: 500,
                error: error.message
            })
        }
    }
}
