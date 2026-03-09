import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        const dbURI = process.env.MONGO_DB_URI.replace(
            '<db_username>',
            process.env.MONGO_DB_USER
        )
            .replace('<db_password>', process.env.MONGO_DB_PSW)
            .replace('<db_name>', process.env.MONGO_DB_NAME)

        const conn = await mongoose.connect(dbURI)

        console.log(`MongoDB Conectado: ${conn.connection.host}`)
    } catch (error) {
        console.error(`Error de conexión: ${error.message}`)
        process.exit(1)
    }
}

export const disconnectDB = async () => {
    try {
        await mongoose.disconnect()
        console.log('base de datos desconectada')
    } catch (error) {
        console.log('error al desconenctar la base de datos', error)
    }
}
