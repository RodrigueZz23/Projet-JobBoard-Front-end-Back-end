const jwt = require("jsonwebtoken");

function adminAuth(req, res, next) {
  const jwtToken = req.cookies["jwtToken"];
  if (!jwtToken) {
    return res.status(401).json({ message: "Non autorisé" });
  }
  try {
    const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET);
    if (!decoded.admin) {
      return res.status(401).send("Non autorisé");
    }
  } catch (e) {
    return res.status(401).send("Token invalide");
  }
  next();
}

module.exports = adminAuth;
