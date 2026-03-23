const express = require("express");
const router = express.Router();

const{productSchema} = require('../dtos/product.dto');

//Succession de middleware donnant les autorisation pour ajouter un produit
const validToken = require('../middlewares/auth.middleware');
const isAdmin = require('../middlewares/isAdmin.middleware');
const validate = require('../middlewares/validate.middleware');

//const userController = require("../controllers/auth.controller");
const productController = require("../controllers/product.controller");


//Renvoie la liste de tout les produits
router.get("/", productController.GetAll);

//router pour un récuperer un produit par son id
router.get("/:id", productController.GetById);

//router pour ajouter un produit
router.post("/",validToken,isAdmin,validate(productSchema) ,productController.addProduct);
module.exports = router;