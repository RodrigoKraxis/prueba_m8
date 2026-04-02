import { Patient } from "../../models/Patient.model.js";
import { Logger } from "../../utils/Logger.js";

export class PatientService {
    static logger = new Logger('PATIENT_SERVICE')


    static async create(data) {
        try {
            this.logger.info('Inicializando servicio de creacion de pacientes')

            const patient = await Patient.create(data);
            this.logger.debug('Paciente creado con exito', patient)
            return patient
        } catch (error) {
            this.logger.error(`Error de operación en Paciente: ${error.message}`)
            throw error
        }
    }

    static async findAll() {
        try {
            this.logger.info('Incializando búsqueda de pacientes')
            const patients = await Patient.findAll({
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            })
            this.logger.info(`Se encontraron ${patients.length} pacientes`)
            return patients
        } catch (error) {
            this.logger.error(`Error al encontrar los pacientes: ${error.message}`)
            throw new Error('Error al encontrar los pacientes')
        }
    }

    static async findById(id) {
            try {
                this.logger.info('Inicializando servicio de obtención de paciente por ID')
                const patient = await Patient.findByPk(id, {
                    attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
                });
    
                if (!patient) {
                    this.logger.warn(`Paciente con id: ${id} no encontrado`)
                    throw new NotFoundError('No pudimos encontrar al paciente', `Paciente con id: ${id} no encontrado`)
                }
    
                this.logger.debug('Paciente encontrado con éxito')
    
                return patient
            } catch (error) {
                this.logger.error(`Error al encontrar el paciente con id: ${id} - ${error.message}`)
                throw error
            }
        }
    
        static async findByName(name) {
            try {
                this.logger.info('Inicializando servicio de obtención de paciente por nombre')
                const patient = await Patient.findOne({
                    where: { name },
                    attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
                })
                this.logger.debug('Paciente encontrado con éxito')
    
                return patient
            } catch (error) {
                this.logger.error(`Error al encontrar el paciente ${error.message}`)
                throw new PatientError('Error al encontrar el paciente')
            }
        }
    
        static async update(id, newData) {
            try {
                this.logger.info('Inicializando servicio de actualización de paciente por id')
    
                const [updateRows, [patientUpdated]] = await Patient.update(newData, {
                    where: { id },
                    returning: true,
                })
    
                if (updateRows === 0) {
                    throw new NotFoundError(`No se encontro al paciente con el id: ${id}`)
                }
                this.logger.debug('Paciente actualizado con éxito', patientUpdated)
    
                const updatedPatient = await Patient.findByPk(id, {
                    attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
                });
    
                return updatedPatient
            } catch (error) {
                this.logger.error('Error al intentar actualizar al paciente')
                throw new PatientError('Error al actualizar al paciente')
            }
        }
    
        static async delete(id) {
            try {
                this.logger.info('Inicializando servicio de eliminación de paciente por id')
                //confirmamos que el paciente esta
                this.logger.info('Buscando al paciente')
                const patient = await Patient.findByPk(id)

                if (!patient) {
                    this.logger.error(`Paciente no encontrado`)
                    throw new NotFoundError(`No encontramos ningún paciente con id: ${id}`)
                }
                this.logger.debug('Paciente encontrado y listo para eliminar')
    
                await patient.destroy()
                this.logger.info('Paciente eliminado con éxito')
            } catch (error) {
                this.logger.error("Error al intentar eliminar al paciente");
                throw new PatientError("Error al eliminar al paciente");
            }
        }
    
        static async restore(id) {
            try {
                this.logger.info('Inicializando servicio de restauración de paciente por id')
                this.logger.info('Buscando al paciente')
                const patient = await Patient.findByPk(id, { paranoid: false })
    
                if (!patient) {
                    this.logger.error(`Paciente no encontrado`)
                    throw new NotFoundError(`No encontramos ningún paciente con id: ${id}`)
                }
                this.logger.debug('Paciente encontrado y listo para restaurar')
    
                await patient.restore()
                this.logger.info('Paciente restaurado con éxito')
            } catch (error) {
                this.logger.error("Error al intentar restaurar al paciente");
                throw new PatientError("Error al restaurar al paciente");
            }
        }
}