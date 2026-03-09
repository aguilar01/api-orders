const express = require("express");
const cors = require("cors");

const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API de pedidos funcionando 🚀");
});

app.use("/order", orderRoutes);

module.exports = app;