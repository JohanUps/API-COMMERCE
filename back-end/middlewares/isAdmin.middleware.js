const User = require("../models/User");

// middleware direct (pas une factory)
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || user.role !== 'admin') {
      return res.status(403).json({
        error: true,
        message: "Accès interdit",
      });
    }

    next();

  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Erreur serveur",
    });
  }
};

module.exports = isAdmin;