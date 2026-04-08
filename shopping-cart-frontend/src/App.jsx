import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetchProducts()
    fetchCart()
  }, [])

  const fetchProducts = () => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error fetching products:", err))
  }

  const fetchCart = () => {
    fetch('http://localhost:5000/api/cart')
      .then(res => res.json())
      .then(data => setCart(data))
      .catch(err => console.error("Error fetching cart:", err))
  }

  const handleAddToCart = (productId) => {
    fetch('http://localhost:5000/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId })
    }).then(() => fetchCart())
  }

  const handleUpdateQuantity = (cartItemId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change
    if (newQuantity > 0) {
      fetch(`http://localhost:5000/api/cart/${cartItemId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQuantity })
      }).then(() => fetchCart())
    } else {
      handleRemove(cartItemId)
    }
  }

  const handleRemove = (cartItemId) => {
    fetch(`http://localhost:5000/api/cart/${cartItemId}`, {
      method: 'DELETE'
    }).then(() => fetchCart())
  }

  return (
    <div className="app-container">
      <header>
        <h1>🎮 Kunhua's Gaming Gear</h1>
      </header>
      
      <section className="product-section">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              {}
              <img src={product.image} alt={product.name} className="product-image" />
              
              <h3>{product.name}</h3>
              <p className="description">{product.description}</p>
              <p className="price">${product.price}</p>
              <button className="add-btn" onClick={() => handleAddToCart(product._id)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="cart-section">
        <h2>🛍️ Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="empty-msg">Your cart is currently empty.</p>
        ) : (
          <div className="cart-list">
            {cart.map((item) => (
              <div key={item._id} className="cart-item">
                <div className="item-info">
                  <span className="item-name">{item.productId?.name}</span>
                  <span className="item-price">${item.productId?.price}</span>
                </div>
                
                <div className="item-actions">
                  <button onClick={() => handleUpdateQuantity(item._id, item.quantity, -1)}>-</button>
                  <span className="quantity">{item.quantity}</span>
                  <button onClick={() => handleUpdateQuantity(item._id, item.quantity, 1)}>+</button>
                  <button className="remove-btn" onClick={() => handleRemove(item._id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default App