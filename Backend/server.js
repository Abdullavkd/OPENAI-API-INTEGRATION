import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');

import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import connectDB from './connectDb.js';
import userRouter from './Router/userRouter.js';
import { OpenAI } from 'openai/client.js';
import aiRouter from './Router/aiRouter.js';


const app = express();
app.use(cookieParser())
app.use(express.json());
// app.use(cors({
//     origin: process.env.CLIENT_URL,
//     credentials: true
// }));
app.use(morgan('dev'));

const openAI = new OpenAI({
    apiKey: process.env.HF_API_KEY,
});

connectDB();

// Routes
app.use('/auth', userRouter)
app.use('/ai', aiRouter);


const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server Running in ${process.env.NODE_ENV || 'dev'} mode on port ${PORT}`)
});