import express, { urlencoded } from 'express'
import cors from 'cors'
import { env } from '../../config/env.config.js'
import { Logger } from '../../utils/Logger.js'
import { DB } from '../db/DB.service.js'
import { httpLogger } from '../../middlewares/logger.middleware.js'
import appRouter from '../../routes/index.js'
import { errorHandler } from '../../middlewares/error.middleware.js'




const { server } = env

export class Server {
    static app = express()
    static environment = server.environment
    static port = server.port

    static logger = new Logger('SERVER')

    static async bootstrap(config={}) {
        server.environment==='PROD'
            ? this.logger.info('Inicializando en producccion')
            : this.logger.info('Inicializando en desarrollo')   

        this.app.use(cors())
        this.app.use(express.json())
        if(config.multiformat){
            this.logger.info('Inicializando form format para el servidor')
            this.app.use(urlencoded({ extended: true }))
        }
        if(config.loggerPerformance){

            this.logger.info('Inicializando logger de perfpormance')
            this.app.use(httpLogger)
        }

        this.app.use('/api/v1', appRouter)
        this.app.use(errorHandler)

        try {

            await DB.init()
            this.app.listen(this.port, ()=> {
                this.logger.info(`Servidor corriendo en ep puerto ${this.port}`)
            })
        } catch (error) {
            this.logger.error(`Error al arrancar el servidor ${error.message}`)
            throw new Error(`Error al arrancar el servidor`)   
        }
    }
}