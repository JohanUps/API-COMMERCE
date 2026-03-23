const Joi = require('joi');

const userShema = Joi.object({
    email: Joi.string().email().trim().required().messages({
        'string.empty': 'L\'email est requis',
        'string.email': 'Email invalide'
    }),
    password: Joi.string().min(6).required().messages({
        'string.empty': 'Mot de passe requis',
        'string.min': 'Minimum 6 caractères'
    }),
    role: Joi.forbidden(),
});

module.exports = {userShema};