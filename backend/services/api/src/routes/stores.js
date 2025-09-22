import { Router } from "express";
import { q } from "../db.js";
import { requireAuth } from "../requireAuth.js";

const router = Router();

// Get store by ID
router.get("/", async (_req, res) => {
    try {
        const rows = await q(
            `SELECT id, name, city, delivery_radius_mi
             FROM stores
             ORDER BY id`   
        );
        res.json(rows);
    }   catch (err) {
        console.error("GET /stores error:", err);
        res.status(500).json({ error: "server error" });
    } 
});

// POST /stores (owener = current user  
router.post("/", requireAuth, async (req, res) => {
    try {
        const {
             name: storeName,
             address_line1,
             city, 
             state,
             zip = null,
            delivery_radius_mi = 5,
        } = req.body;
        
        if (!storeName || !address_line1 || !city || !state) {
            return res.status(400).json({ error: "Missing required fields"});
        }

        const rows = await q(
            `INSERT INTO stores 
            (name, owner_user_id, address_line1, city, state, zip, delivery_radius_mi) 
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *`,
            [storeName, req.user.id, address_line1, city, state, zip, delivery_radius_mi]
        );
        return res.status(201).json(rows[0]);
    }   catch (err) {
        console.error("POST /stores error:", err);
        res.status(500).json({ error: "server error" });
    } 
});
export default router;