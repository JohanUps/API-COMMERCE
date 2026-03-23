const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Le nom ne peut pas être vide',
    'any.required': 'Le nom est obligatoire'
  }),
  //Autorisation d'avoir un produit sans description
  description: Joi.string().trim().allow('', null),

  price: Joi.number().min(0).required().messages({
    'number.base': 'Le prix doit être un nombre',
    'number.min': 'Le prix doit être supérieur ou égal à 0',
    'any.required': 'Le produit doit avoir un prix'
  }),

  stock: Joi.number().min(0).required().messages({
    'number.base': 'Le stock doit être un nombre',
    'number.min': 'Le stock doit être supérieur ou égal à 0',
    'any.required': 'Le produit doit avoir un stock'
  }),
  //Autorisation d'avoir un produit sans catégorie
  category: Joi.string().trim().allow('', null),

  tags: Joi.array().items(Joi.string().trim()).default([]).messages({
      'array.base': 'Les tags doivent être fourni dans un tableau'
    }),

  createdAt: Joi.date()
});

module.exports = { productSchema };