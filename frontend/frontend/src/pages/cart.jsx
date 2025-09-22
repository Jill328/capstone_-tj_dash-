
import React from "react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {getCart, removeFromCart } from "../lib/cart";

export default function CartPage() {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        setCart(getCart());
    
    }, []);

    const handleRemove = (id) => {
        removeFromCart(id);
        setCart(getCart());
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
                <p>Cart is empty. <Link to="/categories">Go Shooping</Link></p>
            ) : (
              <>
              <ul>
                {cart.map((item) => (
                    <li key= {item.id} style={{ marginBottom: "10px" }}>
                        {item.name} - ${item.price} x {item.qty}
                        <button onClick={() => handleRemove(item.id)} style={{ marginLeft: "10px" }}> Remove 
                            </button>
                    </li>
                  ))}
                </ul>
                <p><b>Total:</b> ${total.toFixed(2)}</p>
                <Link to="/checkout">
                <button>Proceed to Checkout</button>
                </Link>
                </>  
            )}
        </div>
    );

}

