import React from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {FaShoppingCart} from 'react-icons/fa'
import './Navbar.css'
function Navbar({cart}) {
  const navigate=useNavigate();
  function change(){
    let v=document.getElementById("input").value;
    navigate(`/products?search=${v}`)
  }
  return (
    <>
    <nav className="nav">
        <ul className="parent">
            <li><Link to="/home" className='navlink'>Home</Link></li>
            <li><Link to="/about" className='navlink'>About</Link></li>
            <li><Link to="/contact"className='navlink'>Contact</Link></li>
            <li><Link to="/products" className='navlink'>Products</Link></li>
             <li><Link to="/cart" className="navlink cart-icon"><FaShoppingCart /><span>{cart.length}</span></Link></li>
            <li><input type="text" placeholder="search products" id="input"/></li>
            <li><button onClick={change}>Search</button></li>
        </ul> 
    </nav>
    </>
  )
}
export default Navbar
