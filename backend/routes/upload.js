const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const pool = require("../db");

const router = express.Router();
const upload = multer({ dest: "tmp/" }); // Multer usa tmp/

router.post("/:type", upload.single("csvFile"), async (req, res) => {
  const type = req.params.type;
  const allowed = ["clientes", "produtos", "vendas"];
  if (!allowed.includes(type)) return res.status(400).send("Tipo inválido");

  const table = `stg_${type}`;
  const filePath = req.file.path;

  const connection = await pool.getConnection();
  try {
    await connection.query(`TRUNCATE TABLE ${table}`);

    const rows = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => rows.push(row))
      .on("end", async () => {
        for (const r of rows) {
          if (type === "clientes") {
            await connection.query(
              `INSERT INTO stg_clientes (id_cliente, nome, email, nascimento, cidade, estado) VALUES (?,?,?,?,?,?)`,
              [r.id_cliente, r.nome, r.email, r.nascimento, r.cidade, r.estado]
            );
          } else if (type === "produtos") {
            await connection.query(
              `INSERT INTO stg_produtos (id_produto, nome_produto, categoria, preco, estoque) VALUES (?,?,?,?,?)`,
              [r.id_produto, r.nome_produto, r.categoria, r.preco, r.estoque]
            );
          } else if (type === "vendas") {
            await connection.query(
              `INSERT INTO stg_vendas (id_venda, id_cliente, id_produto, quantidade, data_venda) VALUES (?,?,?,?,?)`,
              [r.id_venda, r.id_cliente, r.id_produto, r.quantidade, r.data_venda]
            );
          }
        }

        // Remove o arquivo somente após processar todo CSV
        fs.unlink(filePath, (err) => {
          if (err) console.error("Erro ao remover tmp:", err);
        });

        res.send(`Upload concluído para ${table}`);
      });
  } catch (err) {
    res.status(500).send(err.message);
  } finally {
    connection.release();
  }
});

module.exports = router;
