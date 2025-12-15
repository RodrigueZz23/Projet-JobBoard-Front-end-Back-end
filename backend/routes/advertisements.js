// OK
const pool = require("../db/pool");
const adminAuth = require("../middlewares/adminAuth");
const express = require("express");
const router = express.Router();

// GET /advertisements
router.get("/", async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const response = await conn.query("SELECT * FROM `advertisement`");
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la récupération des annonces");
  }
});

// GET /advertisements/:id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const conn = await pool.getConnection();
    const response = await conn.query(
      "SELECT * FROM `advertisement` WHERE id = ?",
      [id]
    );
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la récupération de l'annonce");
  }
});

// DELETE /advertisements/:id
router.delete("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    const conn = await pool.getConnection();
    const response = await conn.query(
      "DELETE FROM advertisement WHERE id = ?",
      [req.params.id]
    );
    pool.releaseConnection(conn);
    res.send(response[0]);
  } catch (e) {
    console.error(e);
    return res.status(500).send("Erreur lors de la suppression");
  }
});

// POST /advertisements
router.post("/", adminAuth, async (req, res) => {
  try {
    console.log(req.body);
    const {
      company_id,
      description,
      duration,
      experience,
      full_description,
      languages,
      location,
      salary,
      skills,
      start_date,
      studies,
      title,
      type_contract,
      type_hybrid,
      type_work,
      picture,
    } = req.body || {};
    const missing = [];
    if (company_id == null) missing.push("company_id");
    if (description == null) missing.push("description");
    // if (duration == null) missing.push("duration");
    if (experience == null) missing.push("experience");
    if (full_description == null) missing.push("full_description");
    if (languages == null) missing.push("languages");
    if (location == null) missing.push("location");
    if (salary == null) missing.push("salary");
    if (skills == null) missing.push("skills");
    if (start_date == null) missing.push("start_date");
    if (studies == null) missing.push("studies");
    if (title == null) missing.push("title");
    if (type_contract == null) missing.push("type_contract");
    if (type_hybrid == null) missing.push("type_hybrid");
    if (type_work == null) missing.push("type_work");
    if (picture == null) missing.push("picture");


    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
    const conn = await pool.getConnection();
    const skillsValue = Array.isArray(skills) ? JSON.stringify(skills) : skills;
    const startDateValue = new Date(start_date);
    await conn.query(
      "INSERT INTO advertisement ( company_id, description,duration,experience, full_description,languages,location,salary,skills,start_date,studies,title,type_contract,type_hybrid,type_work,picture) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
      [
        company_id,
        description,
        duration,
        experience,
        full_description,
        languages,
        location,
        salary,
        skillsValue,
        startDateValue,
        studies,
        title,
        type_contract,
        type_hybrid,
        type_work,
        picture
      ]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Une erreur est survenue lors de la création de l'annonce");
  }
});

// PUT /advertisements/:id
router.put("/:id", adminAuth, async (req, res) => {
  if (!req.params.id) return res.status(400).send("Id manquant");
  try {
    console.log(req.body);
    const {
      company_id,
      description,
      duration,
      experience,
      full_description,
      id,
      languages,
      location,
      salary,
      skills,
      start_date,
      studies,
      title,
      type_contract,
      type_hybrid,
      type_work,
      picture
    } = req.body || {};
    const missing = [];
    if (company_id == null) missing.push("company_id");
    if (description == null) missing.push("description");
    // if (duration == null) missing.push("duration");
    if (experience == null) missing.push("experience");
    if (full_description == null) missing.push("full_description");
    if (languages == null) missing.push("languages");
    if (location == null) missing.push("location");
    if (salary == null) missing.push("salary");
    if (skills == null) missing.push("skills");
    if (start_date == null) missing.push("start_date");
    if (studies == null) missing.push("studies");
    if (title == null) missing.push("title");
    if (type_contract == null) missing.push("type_contract");
    if (type_hybrid == null) missing.push("type_hybrid");
    if (type_work == null) missing.push("type_work");
    if (picture == null) missing.push("picture");

    console.log(picture);
    console.log(missing)

    if (missing.length) {
      return res
        .status(400)
        .send(`Informations manquantes: ${missing.join(", ")}`);
    }
    const conn = await pool.getConnection();
    const skillsValue = Array.isArray(skills) ? JSON.stringify(skills) : skills;
    const startDateValue = new Date(start_date);
    await conn.query(
      "UPDATE advertisement SET company_id = ?,description = ?,duration = ?,experience = ?,full_description = ?,languages = ?,location = ?,salary = ?,skills = ?,start_date = ?,studies = ?,title = ?,type_contract = ?,type_hybrid = ?,type_work = ?,picture = ? WHERE id = ?",
      [
        company_id,
        description,
        duration,
        experience,
        full_description,
        languages,
        location,
        salary,
        skillsValue,
        startDateValue,
        studies,
        title,
        type_contract,
        type_hybrid,
        type_work,
        picture,
        id,
      ]
    );
    pool.releaseConnection(conn);
    res.send("ok");
  } catch (e) {
    console.error(e);
    return res
      .status(500)
      .send("Une erreur est survenue lors de la modification de l'annonce");
  }
});

module.exports = router;
