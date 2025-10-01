import express, { json } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import todoRoutes from './routes/todoRoutes.js';
import { setupSwagger } from './swagger.js';

import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(json());

// Brancher les routes API
app.use('/api/todos', todoRoutes);

//Configure Swagger
setupSwagger(app);

// Définir __dirname pour les modules ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir les fichiers du frontend React
app.use(express.static(path.join(__dirname, '../todolist/dist')));

// Fallback : si aucune route API n’est trouvée, renvoyer index.html
app.get((_req, res) => {
  res.sendFile(path.join(__dirname, '../todolist/dist', 'index.html'));
});


app.get("/", (_req, res) => {
  res.json({ message: "Bienvenue sur l’API Todo" });
});

const PORT = process.env.PORT || 5000;

const MONGODB_URI = process.env.MONGODB_URI; 

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);  
      console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });