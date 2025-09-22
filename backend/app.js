import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import userRoutes from "../backend/routes/user.routes.js";
import projectRoutes from '../backend/routes/project.routes.js';
import aiRoutes from "../backend/routes/ai.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

app.use('/users', userRoutes);
app.use('/projects', projectRoutes);
app.use('/ai', aiRoutes);


export default app;