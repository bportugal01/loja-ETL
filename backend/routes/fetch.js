const express = require("express");
const pool = require("../db");
const router = express.Router();

router.get("/:table", async (req, res) => {
  const table = req.params.table;
  const allowed = [
    "stg_clientes",
    "stg_produtos",
    "stg_vendas",
    "dim_cliente",
    "dim_produto",
    "fato_venda",
  ];
  if (!allowed.includes(table)) return res.status(400).json({ error: "Tabela inválida" });

  try {
    const [rows] = await pool.query(`SELECT * FROM ${table} LIMIT 1000`);
    res.json({ rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
