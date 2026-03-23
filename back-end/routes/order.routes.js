const express = require("express");
const router = express.Router();

const orderController = require("../controllers/order.controller");
const validate = require("../middlewares/validate.middleware");
const validToken = require('../middlewares/auth.middleware');
const { orderSchema } = require("../dtos/order.dto");

router.post("/orders",validToken ,validate(orderSchema), orderController.addOrder);

module.exports = router;