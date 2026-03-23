const Order = require("../models/Order");
const Product = require("../models/Product");

const addOrder = async (req, res) => {
  try {
    const { items } = req.validatedBody;

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          error: true,
          message: `Produit non trouvé: ${item.productId}`,
        });
      }

      if (item.quantity > product.stock) {
        return res.status(400).json({
          error: true,
          message: `Stock insuffisant pour ${product.name}`,
        });
      }

      const unitPrice = product.price;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        unitPrice,
      });

      total += unitPrice * item.quantity;
    }

    const order = await Order.create({
      user: req.user.id, 
      items: orderItems,
      total,
      status: "pending",
    });

    return res.status(201).json(order);

  } catch (error) {
     console.error(error);
    return res.status(500).json({ //Message pour voir les erreur en clair
        error: true,
        message: error.message
        });
    }
};

module.exports = { addOrder };