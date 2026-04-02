import dotenv from 'dotenv'

dotenv.config()

export const env = {
    server: {
        environment: process.env.ENVIRONMENT,
        port: process.env.PORT
    },
    db: {
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: process.env.DB_DIALECT

    },
    auth: {
        saltRound: Number(process.env.SALT_ROUNDS),
        secret: process.env.SECRET_KEY,
        expiresIn: process.env.EXPIRES_IN
    }
}
