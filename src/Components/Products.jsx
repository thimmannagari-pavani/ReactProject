import React from 'react'
import './Products.css'
import {Link, Outlet} from 'react-router-dom'
function Products() {
  return (
    <div>
      <ul className='parent'>
         <li><Link to="cakes">Cakes</Link></li>
         <li><Link to="cupcakes">Cupcakes</Link></li>
         <li><Link to="donuts">Donuts</Link></li>
         <li><Link to="pastries">Pastries</Link></li>
      </ul>
      <Outlet/>
    </div>
  )
}
export default Products
