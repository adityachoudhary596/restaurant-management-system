const mongoose = require("mongoose");
require("dotenv").config();

const Cart = require("./models/Cart");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Cart.deleteMany({});
  console.log("Cart cleared");
  process.exit();
}).catch(err => {
  console.error(err);
  process.exit();
});
