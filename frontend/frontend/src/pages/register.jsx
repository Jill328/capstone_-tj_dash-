import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"
import { register } from "../lib/api";
import React from "react";

export default function RegisterPage () {
    const nav = useNavigate();
    const [email, setEmail]= useState("");
    const [password, setPassword] = useState("");
    const [err, setErr]= useState("");

    async function onSubmit(e) {
        e.preventDefault();
        setErr("");
        try {
            const res = await register({ email, password });
            if (res?.token) localStorage.setItem("api_token", res.token);
            nav("/categories");
        }   catch (e) {
            setErr(String(e.message || e));
        }
    }

    return (
      <div style={{ padding: 24, maxWidth: 420 }}>
        <h2>Create account</h2>
        {err && (
        <div style={{ color: "#b00020", margin: "8px 0px" }}>{err}</div>
        )}

        <form onSubmit={onSubmit} style={{ display: "grid", gap: 12}}>
            <label>Email
                <input 
                 value={email} 
                 onChange={(e)=>setEmail(e.target.value)}
                 type="email" 
                 required style ={{ width: "100%", padding:8 }}
                />
            </label>

            <label> Password
                <input 
                 value={password} 
                 onChange={(e)=>setPassword(e.target.value)}
                 type="password" 
                 required style ={{ width: "100%", padding:8 }} 
                 />
            </label>
                
            <button type="submit" style={{ padding:"10px 12px" }}>
                Register
            </button>
        </form>
        <div style={{ marginTop: 12 }}>
                    Already have an account? <Link to="/login">Log in</Link>
        </div>
        </div>

    )
}