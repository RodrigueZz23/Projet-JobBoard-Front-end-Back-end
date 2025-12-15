// OK
const pool = require("../db/pool");
const express = require("express");
const router = express.Router();
const adminAuth = require("../middlewares/adminAuth");

// GET /applications
router.get("/", adminAuth, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const response = await conn.query(
      "SELECT id,user_id,company_id,advertisement_id,name,email,tel,cover_letter,state,cv,`read`,created_at,updated_at FROM `application`"
    );
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Erreur lors de la récupération des applications");
  }
});

// DELETE /applications/:id
router.delete("/:id", adminAuth, async (req, res) => {
  try {
    if (!req.params.id) return res.status(400).send("Id manquant");
    const conn = await pool.getConnection();
    const response = await conn.query("DELETE FROM application WHERE id = ?", [
      req.params.id,
    ]);
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Erreur lors de la suppression de l'application");
  }
});

// POST /applications/apply
router.post("/apply", async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const {
      user_id = null,
      company_id,
      advertisement_id,
      cv_base64,
      cover_letter_base64,
      name,
      email,
      tel,
    } = req.body;

    const cvBuffer = Buffer.from(cv_base64, "base64");
    const coverLetterBuffer = Buffer.from(cover_letter_base64,"base64");

    await conn.query(
      "INSERT INTO application (user_id, company_id, advertisement_id, cv, name, email, cover_letter, tel, state) VALUES (?,?,?,?,?,?,?,?,?)",
      [
        user_id,
        company_id,
        advertisement_id,
        cvBuffer,
        name,
        email,
        coverLetterBuffer,
        tel,
        "sent",
      ]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la création de l'application");
  }
});

// GET /applications/:id/cv
router.get("/:id/cv", adminAuth, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query("SELECT cv FROM application WHERE id = ?", [
      req.params.id,
    ]);
    pool.releaseConnection(conn);

    if (rows.length === 0) {
      return res.status(404).send("CV not found");
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=cv.pdf");
    res.send(rows[0].cv);
  } catch (e) {
    console.error(e);
    return res.status;
  }
});

// GET /applications/:id/cl
router.get("/:id/cl", adminAuth, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query("SELECT cover_letter FROM application WHERE id = ?", [
      req.params.id,
    ]);
    pool.releaseConnection(conn);

    if (rows.length === 0) {
      return res.status(404).send("Cover letter not found");
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=cl.pdf");
    res.send(rows[0].cover_letter);
  } catch (e) {
    console.error(e);
    return res.status;
  }
});

// PUT /applications/:id
router.put("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    console.log(req.body);
    const {
      advertisement_id,
      company_id,
      cover_letter,
      email,
      id,
      cv,
      name,
      state,
      tel,
      user_id,
    } = req.body || {};
    const missing = [];
    if (company_id == null) missing.push("company_id");
    if (advertisement_id == null) missing.push("advertisement_id");
    if (cover_letter == null) missing.push("cover_letter");
    if (email == null) missing.push("email");
    if (name == null) missing.push("name");
    if (state == null) missing.push("state");
    if (tel == null) missing.push("tel");
    if (user_id == null) missing.push("user_id");
    if(cv == null) missing.push('cv')

    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
     const cvBuffer = Buffer.from(cv, "base64");
     const clBuffer = Buffer.from(cover_letter, "base64");
    const conn = await pool.getConnection();
    await conn.query(
      "UPDATE application SET company_id = ?,advertisement_id = ?,cover_letter = ?,email = ?,name = ?,state = ?,tel = ?,user_id = ?,cv = ? WHERE id = ?",
      [
        company_id,
        advertisement_id,
        clBuffer,
        email,
        name,
        state,
        tel,
        user_id,
        cvBuffer,
        id,
      ]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send(
        "Une erreur est survenue lors de la modification de la candidature"
      );
  }
});

// POST /applications
router.post("/", adminAuth, async (req, res) => {
  try {
    console.log(req.body);
    const {
      advertisement_id,
      company_id,
      cover_letter,
      email,
      name,
      state,
      tel,
      user_id,
      cv
    } = req.body || {};
    const missing = [];
    if (company_id == null) missing.push("company_id");
    if (advertisement_id == null) missing.push("advertisement_id");
    if (cover_letter == null) missing.push("cover_letter");
    if (email == null) missing.push("email");
    if (name == null) missing.push("name");
    if (state == null) missing.push("state");
    if (tel == null) missing.push("tel");
    if (user_id == null) missing.push("user_id");
    if(cv == null) missing.push("cv")

    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
    const cvBuffer = Buffer.from(cv, "base64");
    const clBuffer = Buffer.from(cover_letter, "base64")
    const conn = await pool.getConnection();
    await conn.query(
      "INSERT INTO application (company_id,advertisement_id,cover_letter,email,name,state,tel,user_id,cv) VALUES (?,?,?,?,?,?,?,?,?)",
      [
        company_id,
        advertisement_id,
        clBuffer,
        email,
        name,
        state,
        tel,
        user_id,
        cvBuffer
      ]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Une erreur est survenue lors de la création de la candidature");
  }
});

// PATCH /applications/:id/read
router.patch("/:id/read", adminAuth, async (req, res) => {
  try {
    if (!req.params.id) return res.status(400).send("Id manquant");
    const conn = await pool.getConnection();
    await conn.query("UPDATE application SET `read` = TRUE WHERE id = ?", [req.params.id]);
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la mise à jour");
  }
});

// PATCH /applications/read-all
router.patch("/read-all/all", adminAuth, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.query("UPDATE application SET `read` = TRUE WHERE `read` = FALSE");
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la mise à jour");
  }
});

module.exports = router;
