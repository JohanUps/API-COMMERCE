//BUT : VÉRIFIER QUE L'UTILISATEUR EST CONNECTÉ AVEC UN TOKEN VALIDE
const jwt = require("jsonwebtoken");

const verifToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: true,
        message: "Token manquant",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(403).json({
      error: true,
      message: "Token invalide",
    });
  }
};

module.exports = verifToken;