import express, { json } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import todoRoutes from './routes/todoRoutes.js';

const app = express();
dotenv.config();

// Middleware
app.use(cors());
app.use(json());
app.use('/api/todos', todoRoutes);

app.get("/", (_req, res) => {
  res.render("index", { title: "Bienvenue sur mon API Express !" });
});

const PORT = process.env.PORT || 5000;

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI; 

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);  
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });