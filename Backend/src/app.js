import express from 'express';
import cookieParser from 'cookie-parser';
import userRouter from './routes/user.routes.js';
import resumeRouter from './routes/resume.routes.js';
import atsRouter from './routes/ats.routes.js';
import cors from 'cors';
import { config } from 'dotenv';
config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const corsOptions = {
  origin: 'http://localhost:5173', // Explicitly set your frontend URL
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.options('*', cors(corsOptions));

app.use(cors(corsOptions));

app.use('/api/users', userRouter);
app.use('/api/resumes', resumeRouter);
app.use('/api/ats', atsRouter);

export default app;
