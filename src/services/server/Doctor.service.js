import { Doctor } from "../../models/Doctor.model.js"
import { DoctorError, NotFoundError } from "../../utils/errors.util.js"
import { Logger } from "../../utils/Logger.js"

export class DoctorService {
    static logger = new Logger('DOCTOR_SERVICE')

    static async create(data) {
        try {
            this.logger.info('Inicializando servicio de creacion de doctores')

            const doctor = await Doctor.create(data);
            this.logger.debug('Doctor creado con exito', doctor)
            return doctor
        } catch (error) {
            this.logger.error(`Error al crear el doctor: ${error.message}`)
            throw new Error('Error al crear  el doctor')
        }
    }

    static async findAll() {
        try {
            this.logger.info('Inicializando servicio de obtención de todos los doctores')

            const doctor = await Doctor.findAll({
                attributes: {
                    exclude: ['createdAt', 'updatedAt', 'deletedAt']
                }
            })


            this.logger.info('Doctores encontrados con éxito')
            return doctor
        } catch (error) {
            this.logger.error(`Error al encontrar los doctores ${error.message}`);
            throw new DoctorError('Error al encontrar los doctores')
        }
    }

    static async findById(id) {
        try {
            this.logger.info('Inicializando servicio de obtención de doctor por ID')
            const doctor = await Doctor.findByPk(id, {
                attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
            });

            if (!doctor) {
                this.logger.warn(`Doctor con id: ${id} no encontrado`)
                throw new NotFoundError('No pudimos encontrar al doctor', `Doctor con id: ${id} no encontrado`)
            }

            this.logger.debug('Doctor encontrado con éxito')

            return doctor
        } catch (error) {
            this.logger.error(`Error al encontrar el doctor con id: ${id} - ${error.message}`)
            throw new DoctorError('Error al encontrar el doctor')
        }
    }

    static async findByName(name) {
        try {
            this.logger.info('Inicializando servicio de obtención de doctor por nombre')
            const doctor = await Doctor.findOne({
                where: { name },
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            })
            this.logger.debug('Doctor encontrado con éxito')

            return doctor
        } catch (error) {
            this.logger.error(`Error al encontrar el doctor ${error.message}`)
            throw new DoctorError('Error al encontrar el doctor')
        }
    }

    static async update(id, newData) {
        try {
            this.logger.info('Inicializando servicio de actualización de doctor por id')

            const [updateRows, [doctorUpdated]] = await Doctor.update(newData, {
                where: { id },
                returning: true,
            })

            if (updateRows === 0) {
                throw new NotFoundError(`No se encontro al doctor con el id: ${id}`)
            }
            this.logger.debug('Doctor actualizado con éxito', doctorUpdated)

            const updatedDoctor = await Doctor.findByPk(id, {
                attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
            });

            return updatedDoctor
        } catch (error) {
            this.logger.error('Error al intentar actualizar al doctor')
            throw new DoctorError('Error al actualizar al doctor')
        }
    }

    static async delete(id) {
        try {
            this.logger.info('Inicializando servicio de eliminación de doctor por id')
            //confirmamos que el doctor esta
            this.logger.info('Buscando al doctor')
            const doctor = await Doctor.findByPk(id)

            if (!doctor) {
                this.logger.error(`Doctor no encontrado`)
                throw new NotFoundError(`No encontramos ningún doctor con id: ${id}`)
            }
            this.logger.debug('doctor encontrado y listo para eliminar')

            await doctor.destroy()
            this.logger.info('Doctor eliminado con éxito')
        } catch (error) {
            this.logger.error("Error al intentar eliminar al doctor");
            throw new DoctorError("Error al eliminar al doctor");
        }
    }

    static async restore(id) {
        try {
            this.logger.info('Inicializando servicio de restauración de doctor por id')
            //confirmamos que el doctor esta
            this.logger.info('Buscando al doctor')
            const doctor = await Doctor.findByPk(id, { paranoid: false })

            if (!doctor) {
                this.logger.error(`Doctor no encontrado`)
                throw new NotFoundError(`No encontramos ningún doctor con id: ${id}`)
            }
            this.logger.debug('doctor encontrado y listo para restaurar')

            await doctor.restore()
            this.logger.info('Doctor restaurado con éxito')
        } catch (error) {
            this.logger.error("Error al intentar restaurar al doctor");
            throw new DoctorError("Error al restaurar al doctor");
        }
    }
}