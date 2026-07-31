import express from 'express'
import dotenv from 'dotenv'
import bodyparser from 'body-parser'
import cors from 'cors'
import mongoose from 'mongoose'
import cookieParser from "cookie-parser";

import userRouter from './routes/User.js'
import PassRouter from './routes/PassWord.js'
import StaticRouter from './routes/StaticRoutes.js'
import { CheckUserAuthentication } from './Middlewares/auth.js'

dotenv.config()

// Connection URL
mongoose.connect('mongodb://localhost:27017/PassWord_Manager-Pro').then(()=>{
  console.log("Connected to MongoDB");
}).catch((err)=>{
  console.log("Error connecting to MongoDB", err);
})


const app = express()
const port = 3000
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(bodyparser.json()) 
app.use(cookieParser());

//Routes:
app.use('/user', userRouter);
app.use("/pass", CheckUserAuthentication, PassRouter);
app.use("/", StaticRouter);



app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
