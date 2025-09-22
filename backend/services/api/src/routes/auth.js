import "dotenv/config";
import { Router } from "express";   
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { q } from "../db.js";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || "dev_fallback_secret";
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS ?? "10", 10);

const JWT_ISSUER = process.env.JWT_ISSUER || undefined;
const JWT_AUDIENCE = process.env.JWT_AUDIENCE || undefined;

//POST /auth/register { email, password, role? }
router.post("/register", async (req, res) => { 
    const { email, password, role = "customer" } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Email+password are required"});
    }

    const hash= await bcrypt.hash(password, BCRYPT_ROUNDS);
    
    try {
    const rows = await q(
       `INSERT INTO users (email, password_hash, role)
        VALUES ($1, $2, $3)
        ON CONFLICT (email) DO NOTHING
        RETURNING id, email, role`,
        [email, hash, role]
    ); 

    if (rows.length === 0) {
        return res.status(409).json({ error: "Email already registered" });
    }

    const user = rows[0];
    let token;
    try {
        token = jwt.sign(
            { id: user.id, role: user.role },
            JWT_SECRET, { expiresIn: "7d" }
        );
} catch (err) {
    console.error("JWT signing failed on register:", err);
    return res.status(500).json({ error: "token_generation_failed" });
}
    return res.status(201).json({ 
        token, 
        user: { id: user.id, email: user.email, role: user.role, store_ids: [] },     
    });
} catch (err) {
  console.error(err);
  return res.status(500).json({ error: "server error" });
}
});
//POST /auth/login { email, password }
router.post("/login", async (req, res) => {
    try {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required"});
    }

    const rows = await q(
    `SELECT id, email, role, password_hash 
    FROM users 
    WHERE email = $1`,
    [email]
    );

    if (rows.length === 0) {
        return res.status(401).json({ error: "Invalid email or password"});
    } 

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
        return res.status(401).json({ error: "Invalid email or password"});
    }
    const store_ids = [];

    let token;
    try{
        token = jwt.sign(
        { id: user.id, role: user.role, store_ids },       
        JWT_SECRET,
        { expiresIn: "7d", issuer: JWT_ISSUER, audience: JWT_AUDIENCE }             
    );
    } catch (err) {
        console.error("JWT signing failed on login:", err);
        return res.status(500).json({ error: "token_generation_failed"});
    }

    // don't return password_hash
    delete user.password_hash;

    return res.json({
        token,
        user: { id: user.id, email: user.email, role: user.role, store_ids },
    });  

}   catch (err) {
    console.error(err);
    return res.status(500).json({ error: "server error" });
}    
});

export default router