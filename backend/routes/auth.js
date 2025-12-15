// OK
const pool = require("../db/pool");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const express = require("express");
const router = express.Router();

// POST /auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).send("Email et mot de passe requis.");
  }
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.execute(
      "SELECT id, name, email,tel, password FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if (!rows || rows.length === 0) {
      const [rows2] = await conn.execute(
        "SELECT id, name, email, password FROM admin WHERE email = ? LIMIT 1",
        [email]
      );
      if (!rows2 || rows2.length === 0) {
        return res.status(401).send("Authentification échouée");
      }
      const user = rows2[0];
      const ok2 = await bcrypt.compare(password, user.password);
      if (!ok2) {
        return res.status(401).send("Authentification échouée");
      }
      const jwtToken = jwt.sign(
        { sub: user.id, email: user.email, admin: true },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.cookie("jwtToken", jwtToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 60 * 60 * 1000,
        path: "/",
      });
      return res.status(200).json({ success: true, admin: true });
    }
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).send("Authentification échouée");
    }

    const jwtToken = jwt.sign(
      { sub: user.id, email: user.email, admin: false },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("jwtToken", jwtToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
      path: "/",
    });

    return res.status(200).json({ success: true, admin: false });
  } catch (err) {
    console.error("Erreur /login :", err);
    return res.status(500).send("Erreur serveur");
  } finally {
    if (conn) pool.releaseConnection(conn);
  }
});

// POST /auth/register
router.post("/register", async (req, res) => {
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

// POST /auth/register pour admin (à laisser commenté en prod)
// router.post("/register", async (req, res) => {
//   const { email, password, name, photo = null } = req.body;
//   const conn = await pool.getConnection();

//   const hashedPassword = await bcrypt.hash(password, 10);
//   await conn.query(
//     "INSERT INTO admin (email, password, name) VALUES (?,?,?)",
//     [email, hashedPassword, name]
//   );
//   pool.releaseConnection(conn);
//   res.send("ok");
// });

// POST /auth/logout
router.post("/logout", (req, res) => {
  res.clearCookie("jwtToken", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });
  res.status(200).json({ success: true });
});

module.exports = router;
