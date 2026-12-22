const mongoose = require("mongoose");

const OdersSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
});

const OrdersModel = mongoose.model("order", OdersSchema);

module.exports = { OrdersModel };
