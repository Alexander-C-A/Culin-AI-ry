import dotenv from "dotenv";
dotenv.config(); // 🔹 cargar variables de entorno antes de todo

import express from "express";
import cors from "cors";
import loginHandler from "./api/login.js";
import registerHandler from "./api/register.js";
import chefsHandler from "./api/chefs.js";

const app = express();

// Middleware CORS
app.use(cors({ origin: "http://localhost:5173" }));

// JSON
app.use(express.json());

// Rutas
app.post("/api/login", loginHandler);
app.post("/api/register", registerHandler);
app.post("/api/chefs", chefsHandler);

// Preflight para todas las rutas /api/*
app.options("/api/*", (req, res) => res.sendStatus(200));

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`));
