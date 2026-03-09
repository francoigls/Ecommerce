import express from 'express'
import dotenv from 'dotenv'
import { connectDB, disconnectDB } from './config/configdb.js'
import mongoose from 'mongoose'
import AuthRoutes from './routes/authRoutes.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import productRoutes from './routes/productsRoutes.js'
dotenv.config()

const app = express()
app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: [
            'Content-Type',
            'Authorization',
            'Cookie',
            'Set-Cookie',
        ],
        credentials: true,
    })
)
app.use(cookieParser())
app.use(express.json())
const PORT = process.env.PORT || 3001

app.use('/api/auth', AuthRoutes)
app.use('/api/products', productRoutes)

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`servidor corriendo en puerto: ${PORT}`)
        })
    })
    .catch(() => {
        disconnectDB()
    })
