const User  = require("../models/User.js");
const { generateJWT } = require("../utils/jwt.utils");
const { hashPassword, comparePassword } = require("../utils/password.utils");

//Création d'un nouvel utilisateur
exports.SignUp = async (req, res) => {
  try {
    //Récupération des information (le role ne vient pas du front-end)
    const {email, password} = req.body;

    //Cas ou l'utilisateur n'a pas rempli tout les champs
    if (!email || !password) {
        return res.status(400).json({
            error: true,
            message: "Email et mot de passe requis",
        });
    }  

    //Email propre pour la vérification et l'ajout
    const cleanEmail = email?.toLowerCase().trim();

    const isExists = await User.findOne({email: cleanEmail});

    if (isExists) {
      return res.status(409).json({
        error: true,
        message: "Un utilisateur est déjà inscrit avec cet email",
      });
    }

    // Hasher le mot de passe
    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      email: cleanEmail,
      password: hashedPassword,
    });
 

    //Creation d'un token
    const token = generateJWT(user._id);

    //Cas utilisateur crée avec succés
    return res.status(201).json({
      token,
      error: false,
      message: "Utilisateur créé avec succès",
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      }
    });

  } catch (error) {
    console.error("[USERS::CONTROLLER::SIGNUP] -", error);
    return res.status(500).json({
      error: true,
      message: "Une erreur interne est survenue, veuillez réessayer plus tard.",
    });
  }
};


//Authentification d'un utilisateur
exports.SignIn = async (req, res) => {
  try {
    //Récupération des information 
    const {email, password} = req.body;

    //On vérifie que l'utilisateur a bien rempli les champs
    if (!email || !password) {
        return res.status(400).json({
            error: true,
            message: "Email et mot de passe requis",
        });
    }

    const cleanEmail = email?.toLowerCase().trim();
    const user = await User.findOne({email : cleanEmail});

    //Verification user necessaire sinon comparePassword(...,user.password) peut crash
    if(!user){
      return res.status(401).json({
            error: true,
            message: "Email ou mot de passe incorrect",
      });
    }
    
    
    const passwordMatch = await comparePassword(password, user.password);

    //Verification email et mdp
    if(!passwordMatch){
      return res.status(401).json({
            error: true,
            message: "Email ou mot de passe incorrect",
        });
    }
    //Connexion reussie
    const token = generateJWT(user._id);
    return res.status(200).json({
      token,
      error: false,
      message: "Connexion reussie",
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      }
    });

  }catch (error) {
    console.error("[USERS::CONTROLLER::SIGNIN] -", error);
    return res.status(500).json({
      error: true,
      message: "Une erreur interne est survenue, veuillez réessayer plus tard.",
    });
  }
};