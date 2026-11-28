
import mongoose from 'mongoose'

let connectionPromise = null

export async function initDatabase() {
    const DATABASE_URL = process.env.DATABASE_URL

    if (!DATABASE_URL) {
        throw new Error('DATABASE_URL is not defined')
    }

    if (mongoose.connection.readyState === 1) {
        return mongoose.connection
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(DATABASE_URL)
            .catch((err) => {
                connectionPromise = null
                throw err
            })
    }

    return connectionPromise
}
