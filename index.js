import express from 'express'
import connectDB from './config/dbConfig.js'
import dotenv from 'dotenv'
import cors from 'cors'
import userRouter from './routes/userRoutes.js'
import postRouter from './routes/postRoutes.js'
import fileRouter from './routes/uploadRoutes.js'

dotenv.config()
const app = express()
// const port = 3000

app.use(cors({
    origin: ["https://social-media-backend-steel.vercel.app/"]
}))
app.use(express.json())

app.use('/api/users', userRouter)
app.use('/api/posts', postRouter)
app.use('/api/uploads', fileRouter)

app.get('/', (req, res) => {
    res.send("Chal Raha Hai")
})

connectDB() 

app.listen(process.env.PORT, () => {
    console.log(`Port Chal Raha Hai ${process.env.PORT}`)
})