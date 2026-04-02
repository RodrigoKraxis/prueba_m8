import { Sequelize } from 'sequelize'
import { env } from './env.config.js'

const { name, user, password, host, port, dialect } = env.db

export const dbConfig = new Sequelize(name, user, password, {
    host,
    port,
    dialect
})