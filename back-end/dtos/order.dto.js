const Joi = require("joi");

const objectId = (value, helpers) => {
  if (!value.match(/^[0-9a-fA-F]{24}$/)) {
    return helpers.error("any.invalid");
  }
  return value;
};

const orderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      productId: Joi.string().custom(objectId).required(),
      quantity: Joi.number().min(1).required(),
    })
  ).min(1).required(),
});

module.exports = { orderSchema };