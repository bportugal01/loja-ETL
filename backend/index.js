const express = require("express");
const cors = require("cors");
const uploadRoutes = require("./routes/upload");
const etlRoutes = require("./routes/etl");
const fetchRoutes = require("./routes/fetch");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Cria a pasta tmp caso não exista
if (!fs.existsSync("tmp")) {
  fs.mkdirSync("tmp");
}

// Rotas
app.use("/upload", uploadRoutes);
app.use("/etl", etlRoutes);
app.use("/fetch", fetchRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
