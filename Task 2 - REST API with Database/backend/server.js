import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/DB.js';
import booksRoutes from './routes/booksRoutes.js'

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({origin: "*"}));
app.use(express.json());

app.use("/api", booksRoutes);

app.listen(PORT, () => {
  connectDB();
    console.log(`Server is running: ${PORT}`);
});
