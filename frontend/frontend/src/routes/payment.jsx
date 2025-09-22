import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSubtotal, clearCart } from "../lib/cart";

export default function PaymentPage() {
    const nav = useNavigate();
    const [card, setCard] = useState("");
    const [name, setName] = useState("");
    const [exp, setExp] = useState("");
    const [cvc, setCVC] = useState("");
    const total = getSubtotal();

    function onPay(e) {
        e.preventDefault();
        if (card.replace(/\s+/g, "").length < 12) return alert("Enter a valid card number");
        if (!name) return alert("Enter the name on card");
        if (!/^\d{2}\/\d{2}$/.test(exp)) return alert("Use MM/YY");
        if(!/^\d{3,4}$/.test(cvc)) return alert("CVC looks off");

        setTimeout (() => {
            clearCart();
            nav("/order-success");
          }, 400);
    }

    return (
        <section style={{ padding:24, maxWidth: 400 }}>
            <h2>Payment</h2>
            <p style={{ margin: "8px 0 16px" }}> Amount due: <strong>${total.toFixed(2)}</strong></p>

            <form onSubmit={onPay} style={{ display: "grid", gap: 12 }}>
                <label>Card number <input value={card} onChange={(e)=>setCard(e.target.value)} placeholder="4242 4242 4242 4242" />
                </label>

                <label>Name on Card <input value={name} onChange={(e)=>setName(e.target.value)} />
                </label>
                <div style={{ display: "flex", gap: 12 }}>

                <label style={{ flex: 1 }}>Exp (MM/YY)
                <input value={exp} onChange={(e)=>setExp(e.target.value)} placeholder="12/27" />
                </label>

                <label style= {{ width: 120 }}>CVC <input value={cvc} onChange={(e)=>setCVC(e.target.value)} placeholder="123" />
                </label>
             </div>
            <button type="submit" style={{ padding: "10px 12px" }}>Pay Now</button>
          </form>
        </section>
    );

}