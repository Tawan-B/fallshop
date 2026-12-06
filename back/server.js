import express from 'express'
import dotenv from 'dotenv'
import userRouter from './src/routers/user-router.js'
import productRouter from './src/routers/product-router.js'
import mongoose from 'mongoose'
import authMiddleware from './src/auth-middleware.js'
import cors from 'cors'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/fallshop')
  .then(() => console.log("MongoDB conectado com sucesso!"))
  .catch(err => console.log("Erro ao conectar:", err));

app.use('/api/user', userRouter)

app.use(authMiddleware)

app.use('/api/product', productRouter)

app.listen(process.env.PORT, () => {
  console.log(`O servidor está rodando na porta ${process.env.PORT}`)
})
