// OK
const pool = require("../db/pool");
const express = require("express");
const router = express.Router();
const adminAuth = require("../middlewares/adminAuth");

// GET /companies
router.get("/", adminAuth, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const response = await conn.query("SELECT * FROM `company`");
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    return res
      .status(500)
      .send("Erreur lors de la récupération des entreprises");
  }
});

// PUT /companies/:id
router.put("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    console.log(req.body);
    const { id, name, email, logo, description, location, tel, website } =
      req.body || {};
    const missing = [];
    if (name == null) missing.push("name");
    if (email == null) missing.push("email");
    if (logo == null) missing.push("logo");
    if (description == null) missing.push("description");
    if (location == null) missing.push("location");
    if (tel == null) missing.push("tel");
    if (website == null) missing.push("website");

    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
    const conn = await pool.getConnection();
    await conn.query(
      "UPDATE company SET email = ?,name = ?,logo = ?, description = ?,location = ?,tel = ?,website = ? WHERE id = ?",
      [email, name, logo, description, location, tel, website, id]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Une erreur est survenue lors de la modification de l'entreprise");
  }
});

// POST /companies
router.post("/", adminAuth, async (req, res) => {
  try {
    console.log(req.body);
    const { name, email, logo, description, location, tel, website } =
      req.body || {};
    const missing = [];
    if (name == null) missing.push("name");
    if (email == null) missing.push("email");
    if (logo == null) missing.push("logo");
    if (description == null) missing.push("description");
    if (location == null) missing.push("location");
    if (tel == null) missing.push("tel");
    if (website == null) missing.push("website");

    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
    const conn = await pool.getConnection();
    await conn.query(
      "INSERT INTO company (email,name,logo, description,location,tel,website) VALUES (?,?,?,?,?,?,?)",
      [email, name, logo, description, location, tel, website]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Une erreur est survenue lors de la création de l'entreprise");
  }
});

// DELETE /companies/:id
router.delete("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    const conn = await pool.getConnection();
    const response = await conn.query("DELETE FROM company WHERE id = ?", [
      req.params.id,
    ]);
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    return res
      .status(401)
      .send("Erreur lors de la suppression de l'entreprise");
  }
});

module.exports = router;
