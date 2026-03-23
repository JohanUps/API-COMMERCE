const Product = require('../models/Product');

//Recuperer tout les produits
exports.GetAll = async (_req, res) => {
  try {
    const products = await Product.find();

    return res.status(200).json(products);
  } catch (error) {
    console.error("[PRODUCTS::CONTROLLER::GETALL] -", error);
    return res.status(500).json({
      error: true,
      message: "Une erreur interne est survenue, veuillez réessayer plus tard.",
    });
  }
};

exports.GetById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if(!product){
        return res.status(404).json({
            error: true,
            message: "Le produit n'existe pas",
        });

    }
    //Renvoie directement le produit comme attendu dans le front-end
    return res.status(200).json(product);
  } catch (error) {
    console.error("[PRODUCTS::CONTROLLER::GETALL] -", error);
    return res.status(500).json({
      error: true,
      message: "Une erreur interne est survenue, veuillez réessayer plus tard.",
    });
  }
};




//On doit verifier 3 points : le produit existe, il est diponible en quantité suffisante
exports.addProduct = async (req, res) => {
  try {
    //On vérifie qu'il n'y ai pas deja de produit avec ce nom
    const exist = await Product.findOne({ name: req.body.name });
    if (exist) {
        return res.status(400).json({
            error: true,
            message: "Produit déjà existant",
        });
    }
    
    //Creation et ajout du produit a la BD
    const newProduct = await Product.create(req.body);

    
    return res.status(201).json({
      error: false,
      message: "Produit créé avec succès",
      newProduct,
    });
  } catch (error) {
    console.error("[PRODUCTS::CONTROLLER::ADDPRODUCT] -", error);
    return res.status(500).json({
      error: true,
      message: "Une erreur interne est survenue, veuillez réessayer plus tard.",
    });
  }
};