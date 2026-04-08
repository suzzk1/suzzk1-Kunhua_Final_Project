const mongoose = require('mongoose');

// 这就是商品的“图纸”
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },       // 商品名称（必须填）
  price: { type: Number, required: true },      // 价格（必须填）
  description: { type: String },                // 描述
  image: { type: String }                       // 图片的链接
});

// 把图纸交给 Mongoose 变成真正的模型，并导出去给别人用
module.exports = mongoose.model('Product', productSchema);