import { dbConfig } from "../../config/db.config.js"
import { initDoctor } from "../../models/Doctor.model.js";
import { initPatient } from "../../models/Patient.model.js";
import { initUser } from "../../models/User.model.js";
import { DBError } from "../../utils/errors.util.js"
import { Logger } from "../../utils/Logger.js"

export class DB {
    static logger = new Logger('DATABASE')

    static async init() {
        try {
            this.logger.info('Inicializando Base de Datos')
            await dbConfig.authenticate()

            this.logger.debug('Comenzando autenticacion en DB')
            await dbConfig.authenticate()
            
            this.logger.debug('Autenticacion exitosa en DB')

            this.initModels(dbConfig)

            this.logger.info('Sincronizando con la Base de Datos')
            await dbConfig.sync({ alter: true })
            this.logger.info('Sincronizacion completada')
        } catch {
            this.logger.error('Error al inicializar la base de datos')
            process.exit(1)
        }
    }

    static initModels(config) {
        try {
            this.logger.info('Inicializando modelos')

            this.logger.debug('Inicializando Modelo Doctor')
            initDoctor(config)
            this.logger.debug('Doctor inicializado con éxito')
            this.logger.debug('Inicializando Modelo Patient')
            initPatient(config)
            this.logger.debug('Patient inicializado con éxito')
            this.logger.debug('Inicializando Modelo User')
            initUser(config)
            this.logger.debug('User inicializado con éxito')

        } catch (error) {
            this.logger.error(`Error al inicializar los módelos: ${error.message}`);
            throw new DBError('Error al inicializar los modelos')
        }
    }
}