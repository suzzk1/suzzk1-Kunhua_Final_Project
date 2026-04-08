const mongoose = require('mongoose');

// 这是购物车里每一项的“图纸”
const cartItemSchema = new mongoose.Schema({
  // productId 用来记录你加了哪个商品。它存的是那件商品在数据库里的专属 ID 身份证号
  productId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  // 购买数量，默认是 1
  quantity: { 
    type: Number, 
    required: true, 
    default: 1 
  }
});

module.exports = mongoose.model('CartItem', cartItemSchema);