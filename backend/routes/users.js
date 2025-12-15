// OK
const pool = require("../db/pool");
const auth = require("../middlewares/auth");
const jwt = require("jsonwebtoken");
const express = require("express");
const router = express.Router();
const adminAuth = require("../middlewares/adminAuth");
const bcrypt = require("bcrypt");

// GET /users/me
router.get("/me", auth, async (req, res) => {
  const token = req.cookies.jwtToken;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const conn = await pool.getConnection();
    let query = "";
    if (!decoded.admin) {
      query = "SELECT id,name,email,tel FROM users WHERE id = ?";
    } else {
      query = "SELECT id,name,email FROM admin WHERE id = ?";
    }
    const [rows] = await conn.query(query, [decoded.sub]);
    pool.releaseConnection(conn);

    if (rows.length === 0) {
      return res.status(404).send("Utilisateur non trouvé");
    }

    let user = rows[0];
    if (decoded.admin) {
      user["role"] = "admin";
    } else {
      user["role"] = "user";
    }

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send(
        "Erreur lors de la récupération des données de l'utilisateur connecté"
      );
  }
});

// PUT /users/me
router.put("/me", auth, async (req, res) => {
  const token = req.cookies.jwtToken;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.admin) {
      console.log(req.body);
      const { email, name, tel, password = null } = req.body || {};
      const missing = [];
      if (email == null) missing.push("email");
      if (name == null) missing.push("name");
      if (tel == null) missing.push("tel");

      if (missing.length) {
        return res
          .status(400)
          .send(`Informations manquantes: ${missing.join(", ")}`);
      }
      const conn = await pool.getConnection();
      await conn.query(
        "UPDATE users SET email = ?,name = ?,tel = ? WHERE id = ?",
        [email, name, tel, decoded.sub]
      );
      if (password != null) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await conn.query("UPDATE users SET password = ? WHERE id = ?", [
          hashedPassword,
          decoded.sub,
        ]);
      }

      pool.releaseConnection(conn);
      res.send("ok");
    } else {
      return res.status(500).send("Admin cant edit his profile");
    }
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send(
        "Erreur lors de la récupération des données de l'utilisateur connecté"
      );
  }
});

// GET /users
router.get("/", adminAuth, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const response = await conn.query(
      "SELECT id,email,name,tel,created_at FROM `users`"
    );
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    return res
      .status(500)
      .send("Erreur lors de la récupération des utilisateurs");
  }
});

// PUT /users/:id
router.put("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    console.log(req.body);
    const { email, id, name, tel } = req.body || {};
    const missing = [];
    if (email == null) missing.push("email");
    if (name == null) missing.push("name");
    if (tel == null) missing.push("tel");

    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
    const conn = await pool.getConnection();
    await conn.query(
      "UPDATE users SET email = ?,name = ?,tel = ? WHERE id = ?",
      [email, name, tel, id]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Une erreur est survenue lors de la modification de l'utilisateur");
  }
});

router.post("/", adminAuth, async (req, res) => {
  try {
    const { email, password, name, tel } = req.body;
    const conn = await pool.getConnection();

    const hashedPassword = await bcrypt.hash(password, 10);
    await conn.query(
      "INSERT INTO users (email, password, name,tel) VALUES (?,?,?,?)",
      [email, hashedPassword, name, tel]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la création de l'utilisateur");
  }
});

// DELETE /users/:id
router.delete("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    const conn = await pool.getConnection();
    const response = await conn.query("DELETE FROM users WHERE id = ?", [
      req.params.id,
    ]);
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    return res
      .status(500)
      .send("Erreur lors de la suppression de l'utilisateur");
  }
});

module.exports = router;
