import React from "react";

import { NavLink } from "react-router-dom"

export default function Sidebar() {
    return (
        <aside style={{ width: "200px", background: "#f4f4f4", padding: "20px" }}>
         <nav>
            <ul style={{ listStyle: "none", padding: 0 }}>
                <li><NavLink to ="/">Home</NavLink></li>
                <li><NavLink to ="/categories">Shop</NavLink></li>
                <li><NavLink to ="/cart">Cart</NavLink></li>
                <li><NavLink to ="/checkout">Checkout</NavLink></li>
            </ul>
         </nav>
       </aside>
    )
}
