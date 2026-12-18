import React from 'react'
import {useParams,useSearchParams} from 'react-router-dom';
import Cakes from './Data/Cakes';
import Cupcakes from './Data/Cupcakes';
import Donuts from './Data/Donuts';
import Pastries from './Data/Pastries';
import './DisplayProducts.css';
function DisplayProducts({cart,setCart}) {
    const[searchparams]=useSearchParams();
    const value=searchparams.get('search');
    const{categoryname}=useParams();
     let data=[];
    if(categoryname=="cakes"){
        data=Cakes;
    }
    else if(categoryname=="cupcakes"){
        data=Cupcakes;
    }
    else if(categoryname=="donuts"){
        data=Donuts;
    }
    else if(categoryname=="pastries"){
        data=Pastries;
    }
    else{
        data=[...Cakes, ...Cupcakes, ...Donuts, ...Pastries];
    }
    if(value){
        data=data.filter((x)=>x.name.toLowerCase().includes(value.toLowerCase()));
    }
    function cartitems(i) {
    let obj = data.find((n) => n.id === Number(i));
    let exist = cart.some((o) => o.id === obj.id);
    if (exist) {
        alert("product already added");
    }
    else {
        alert("product added successfully");
        setCart(prevCart => [...prevCart,{ ...obj, quantity: 1 }]);
    }
    }
    if(data.length==0){
        return(<h1>product is not found</h1>)
    }
  return (
    <div className="products-container">
            {
                data.map((x) => (
                    <div className="product-card" key={x.id}>
                        <img src={x.image} alt={x.name} />
                        <h2>{x.name}</h2>
                        <h3>Price: ₹{x.price}</h3>
                        <p>{x.description}</p>
                        <button onClick={() =>{cartitems(x.id)}}>Add to Cart</button>
                    </div>
                ))
            }
        </div>
  )
}
export default DisplayProducts;
