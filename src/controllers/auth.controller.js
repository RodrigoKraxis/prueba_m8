import { UserService } from "../services/server/User.service.js";

export class AuthController {
    static about(_req, res) {
        res.status(200).json({
            message: 'API Centro Médico',
            statusCode: 200,
            data: {
                description: 'API REST para la gestión de pacientes y médicos de un centro médico',
                version: '1.0.0',
                endpoints: {
                    public: [
                        'GET /api/v1/auth/about - Información sobre la API',
                        'POST /api/v1/auth/signUp - Registro de usuario',
                        'POST /api/v1/auth/login - Inicio de sesión'
                    ],
                    private: [
                        'GET /api/v1/patients - Listar pacientes',
                        'GET /api/v1/doctors - Listar médicos',
                        'POST /api/v1/files - Subir examen (PDF)',
                        'GET /api/v1/files - Listar archivos subidos'
                    ]
                }
            }
        })
    }

    static async register(req, res) {
        try {
            const data = await UserService.register(req.body)
            res.status(201).json({
                message: 'Usuario registrado con éxito',
                statusCode: 201,
                data
            })
        } catch (error) {
            res.status(500).json({
                message: 'Usuario no registrado',
                statusCode: 500,
                error: error.message
            })
        }
    }

    static async login(req, res) {
        try {
            const data = await UserService.login(req.body)
            res.status(200).json({
                message: 'Login exitoso',
                statusCode: 200,
                data,
            })
        } catch (error) {
            res.status(403).json({
                message: 'Credenciales inválidas',
                statusCode: 403,
                error: error.message
            })
        }
    }
}
