import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import chatRoutes from './routes/chat.route.js';

import { connectDB } from './lib/db.js';

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const PORT = isProduction ? Number(process.env.PORT) || 4000 : 5000;

app.set("trust proxy", 1);

const allowedOrigins = [
    "https://nexora-1.vercel.app",
    "http://localhost:5173",
    "http://localhost:5174",
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chat", chatRoutes);

const startServer = (portToUse) => {
    app
        .listen(portToUse, () => {
            console.log(`Server is running on port ${portToUse}`);
            connectDB();
        })
        .on('error', (err) => {
            if (!isProduction && err.code === 'EADDRINUSE') {
                console.warn(`Port ${portToUse} is in use. Trying port ${portToUse + 1}...`);
                startServer(portToUse + 1);
            } else {
                console.error("Failed to start server:", err);
            }
        });
};

startServer(PORT);