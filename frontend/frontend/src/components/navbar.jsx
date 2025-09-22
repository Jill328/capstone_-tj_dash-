import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom"
import { getItemCount } from "../lib/cart";

export default function Navbar() {
    const { pathname } = useLocation();
    const [count, setCount] = useState(getItemCount());

    useEffect(() => {
        const sync = () => setCount(getItemCount());
        
        window.addEventListener("storage", sync);
        window.addEventListener("focus", sync);

        return () => {
         window.removeEventListener("storage", sync);
         window.removeEventListener("focus", sync);
    };
 },  []);

    return (
        <nav 
          style={{ 
            padding: "12px 16px",
            borderBottom:"1px solid #eee", 
            display:"flex", 
            gap:16, 
            alignItems:"center"
            }}
        >

         <Link to = "/" style={link(pathname === "/")}>Home</Link>
         <Link to= "/categories" style={link(pathname.startsWith("/categories"))}>Shop</Link>
         <div style={{ marginLeft:"auto" }}>
            <Link to="/cart" style={link(pathname === "/cart")}>Cart ({count})</Link>
        </div>
    </nav>
    );
}

    const link = (active) => ({
        textDecoration:"none",
        color: active ? "#111" : "#333",
        fontWeight: active ? 700 : 500,
    });
