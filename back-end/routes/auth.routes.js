const express = require("express");
const router = express.Router();

const{userShema} = require('../dtos/user.dto')
const validate = require('../middlewares/validate.middleware')

const userController = require("../controllers/auth.controller");


//Utilisation d'un middleware pour la validation de schéma
router.post("/register",validate(userShema) ,userController.SignUp);
router.post("/login",validate(userShema) ,userController.SignIn);

module.exports = router;