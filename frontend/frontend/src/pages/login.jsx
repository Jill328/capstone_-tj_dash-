import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"
import { login } from "../lib/api";
import React from "react";

export default function LoginPage () {
    const [email, setEmail]= useState("");
    const [password, setPassword] = useState("");
    const [err, setErr]= useState("");
    const nav = useNavigate()

     async function onSubmit(e) {
        e.preventDefault()
        try {
          const res = await login(email, password)
          localStorage.setItem("token", res.token)
          nav("/")
      }   catch (err) {
          setErr(err.message || "Login failed")
      }
    }

    return (
        <div style={{ padding: 24, maxWidth: 420 }}>
        <h2>Log in</h2>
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
                Log in
            </button>
        </form>
        <div style={{ marginTop: 12 }}>
                    Don't have an account? <Link to="/register">Register</Link>
        </div>
        </div>

    )
}


    

