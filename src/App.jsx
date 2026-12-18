import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Contact from './Components/Contact'
import Products from './Components/Products'
import About from './Components/About'
import Home from './Components/Home'
import ErrorPage from './Components/ErrorPage'
import Footer from './Components/Footer'
import DisplayProducts from './Components/DisplayProducts'
import Cart from './Components/Cart'
import {ErrorBoundary} from 'react-error-boundary';
import FallBackComponent from './Components/FallBackComponent'
//import './App.css'
function App() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem('cart')) || [];
  });
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])
  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id)
    );
  }
  function changeQuantity(id, amount) {
    setCart(prevCart => prevCart.map(item => item.id === id ? { ...item, quantity: (item.quantity || 1) + amount } : item).filter(item => item.quantity > 0)
    );
  }
  return (
    <>
      <BrowserRouter>
        <Navbar cart={cart} />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />}>
            <Route index element={
              <ErrorBoundary fallback={<FallBackComponent/>}>
                <DisplayProducts cart={cart} setCart={setCart} />
              </ErrorBoundary>
            } />
            <Route path=":categoryname" element={
              <ErrorBoundary fallback={<FallBackComponent/>}>
                <DisplayProducts cart={cart} setCart={setCart}/>
              </ErrorBoundary>
            } />
          </Route>
          <Route path="*" element={<ErrorPage />} />
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} changeQuantity={changeQuantity}/>}/>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}
export default App;
