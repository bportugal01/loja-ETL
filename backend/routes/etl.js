const express = require("express");
const pool = require("../db");
const router = express.Router();

router.post("/", async (req, res) => {
  const { action } = req.body;
  try {
    if (action === "dims") {
      await pool.query("CALL sp_load_dimensions()");
      res.json({ message: "Dimensões carregadas com sucesso" });
    } else if (action === "fact") {
      await pool.query("CALL sp_load_fact()");
      res.json({ message: "Fato carregado com sucesso" });
    } else {
      res.status(400).json({ error: "Ação inválida" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
