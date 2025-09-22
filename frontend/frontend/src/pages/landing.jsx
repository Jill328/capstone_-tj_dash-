import { Link } from "react-router-dom";
import React from "react";

export default function LandingPage() {
    return (
        <div style={{ padding: 24 }}>
            <h1 style={{ marginBottom: 8 }}>TJ Dash - Grocery Delivery</h1>
            <p style={{ marginBottom: 16 }}>Fresh picks from your local store. Delivered fast.</p>
            <Link to="/categories">
             <button style={{ padding: "10px 14px", borderRadius: 8 }}>Shop now</button>
            </Link>
        </div>
    );
}