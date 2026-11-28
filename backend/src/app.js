
import { postsRoutes } from './routes/posts.js'
import bodyParser from 'body-parser'
import cors from 'cors'
import express from 'express'
import { initDatabase } from './db/init.js'

const app = express()

app.use(cors())
app.use(bodyParser.json())

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
    try {
        await initDatabase()
        next()
    } catch (error) {
        console.error('Database connection failed:', error)
        res.status(500).json({ error: 'Database connection failed' })
    }
})

postsRoutes(app)

app.get('/', (req, res) => {
    res.send('BLOG LANE Backend is running!')
})

export { app }
export default app
