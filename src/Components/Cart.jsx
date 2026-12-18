import React from 'react'
function Cart({ cart,removeFromCart,changeQuantity }) {
    function handleRemove(id) {
    console.log("Removing product ID:", id);
    removeFromCart(id);
  }
    return (
        <div className="products-container">
            {
                cart.length === 0 ? (<h2>Your Cart is Empty!</h2>) : (
                cart.map((x) => (
                    <div className="product-card" key={x.id}>
                        <img src={x.image} alt={x.name} />
                        <h2>{x.name}</h2>
                        <h3>Price: ₹{x.price}</h3>
                        <p>{x.description}</p>
                        <div className="quantity">
                            <button onClick={() => changeQuantity(x.id, -1)}>-</button>
                            <span>{x.quantity || 1}</span>
                            <button onClick={() => changeQuantity(x.id, 1)}>+</button>
                        </div>
                        <h3>
                            Total: ₹{x.price * (x.quantity || 1)}
                        </h3>
                        <button onClick={() => handleRemove(x.id)}>Remove</button>
                    </div>
                ))
            )}
        </div>
    )
}
export default Cart;
