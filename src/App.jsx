import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'

const PRODUCTS = [
  { id: 1, name: "Smart Watch", price: 2999 },
  { id: 2, name: "Bluetooth Buds", price: 1499 },
  { id: 3, name: "Power Bank", price: 999 },
  { id: 4, name: "USB Cable", price: 299 }
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart([...cart, item]);
  
  const removeFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div className="container">
      <Header count={cart.length} />
      <div className="product-grid">
        {PRODUCTS.map(p => (
          <ProductCard key={p.id} item={p} addToCart={addToCart} />
        ))}
      </div>
      <Cart items={cart} remove={removeFromCart} />
    </div>
  )
}

export default App