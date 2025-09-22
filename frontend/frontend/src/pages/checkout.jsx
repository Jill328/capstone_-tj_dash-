import { useState } from "react";
import { getCart } from "../lib/cart";
import { useNavigate } from "react-router-dom";
import React from "react";

export default function CheckoutPage() {
    const navigate = useNavigate();
    const cart = getCart();
    const [address, setAddress] = useState("");

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const handleConfirm = () => {
        //will madd:call backend/orderes API
        console.log("Proceeding to payment:", { address, cart });
    navigate("/payment"); 
    };

    if (cart.length === 0) {
        return <p>Your cart is empty. Add items before checkout.</p>;
    }
    
    return (
        <div style={{ padding: "20px" }}>
            <h2>Checkout</h2>
            <p><b>Total:</b> ${total.toFixed(2)}</p>
        
        <label>
            Delivery Adress:
            <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={{ display: "block", width: "300px" , height: "80px", marginTop: "10px" }}
            />
        </label>
        <button
          onClick={handleConfirm}
          disabled={!address}
          style={{ marginTop: "15px"}}
          >
            Confirm Order
          </button>
        </div>
    );
}