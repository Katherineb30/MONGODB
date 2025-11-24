import express from "express";
import dotenv from "dotenv";
import conectarDB from "./config/config.js";
import categoriasRoutes from "./routes/categorias.routes.js";

const app = express();

dotenv.config();

app.use("/categoria", categoriasRoutes);

const PORT = process.env.PORT;
conectarDB();

app.listen(PORT, () => {
  console.log(`servidor corriendo en el puerto ${PORT}`);
});
