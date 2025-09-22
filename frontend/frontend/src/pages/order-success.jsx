import React from "react";
import {Link } from "react-router-dom";

export default function OrderSuccess() {
    return (
    <section style={{ padding: 24 }}>
        <h2>Order placed</h2>
        <p>Your groceries are on the way!</p>
        <Link to="/categories"><button>Continue Shopping</button></Link>
    </section>
    )
    
}