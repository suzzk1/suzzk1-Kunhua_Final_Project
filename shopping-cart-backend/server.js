const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());


const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String
});

const cartItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  quantity: { type: Number, default: 1 }
});

const Product = mongoose.model('Product', productSchema);
const CartItem = mongoose.model('CartItem', cartItemSchema);


// 
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 
app.post('/api/cart', async (req, res) => {
  try {
    const { productId } = req.body;
    const item = await CartItem.findOneAndUpdate(
      { productId },
      { $inc: { quantity: 1 } },
      { new: true, upsert: true }
    );
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 
app.get('/api/cart', async (req, res) => {
  try {
    const cartItems = await CartItem.find().populate('productId');
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 
app.put('/api/cart/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    const item = await CartItem.findByIdAndUpdate(req.params.id, { quantity }, { new: true });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 
app.delete('/api/cart/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB Atlas');

    // 
    await Product.deleteMany({});
    await CartItem.deleteMany({});
    
    // 
    await Product.insertMany([
      { 
        name: "NVIDIA RTX 5090", 
        price: 1999, 
        description: "Next-gen flagship GPU with unparalleled performance.", 
        image: "/5090.jpg" 
      },
      { 
        name: "Mechanical Keyboard", 
        price: 129, 
        description: "Customizable RGB mechanical keys for gaming.", 
        image: "/keyboard.jpg" 
      },
      { 
        name: "Wireless Mouse", 
        price: 79, 
        description: "Ultra-fast response with ergonomic design.", 
        image: "/mouse.jpg" 
      },
      { 
        name: "Gaming Headset", 
        price: 149, 
        description: "Pro-level audio with noise-canceling mic.", 
        image: "/headset.jpg" 
      },
      { 
        name: "4K Gaming Monitor", 
        price: 499, 
        description: "27-inch 4K UHD display with 144Hz refresh rate for ultra-smooth gaming.", 
        image: "/monitor.jpg" 
      },
      { 
        name: "Pro Game Controller", 
        price: 69, 
        description: "Ergonomic wireless gamepad with haptic feedback and custom triggers.", 
        image: "/controller.jpg" 
      }
    ]);
    
    console.log('📦 Database FORCE REFRESHED with 4 English products and ULTR-STABLE images!');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));