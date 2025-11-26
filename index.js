import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import quotesRoutes from './src/routes/quotes.js';
import errorHandler from './src/middlewares/errorHandler.js';
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(helmet());
app.use(morgan('dev'));

// Rate limit
const limiter = rateLimit({
    windowMs: Number( 60_000),
    max: Number( 100)
});

app.use(limiter);

// Healthchecker
app.get('/health', (req, res) =>
    res.json({ status: 'ok', ts: new Date().toISOString() }));

// CRUD
app.use('/quotes', quotesRoutes);

app.use(errorHandler);

// Initialize mongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to the database!'))
    .catch(err => console.error('Failure connection:', err));

// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`listening on port: ${PORT}`));

export default app;

