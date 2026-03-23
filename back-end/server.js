require('dotenv').config();
const express = require("express");
const connectDB = require('./config/database')
const cors = require("cors");

const app = express();
const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const orderRoutes = require("./routes/order.routes");

//Connexion a MongoDB
connectDB();

const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get('/', (req, res) => {
    return res.json({
        message: "Bienvenue sur l'API !"
    });
});

//auth routes
app.use("/auth", authRoutes);

//products routes
app.use("/products",productRoutes);

//order routes
app.use("/",orderRoutes);


app.listen(PORT, () => {
    console.log(`Serveur démarré sur : http://localhost:${PORT}`);
});
