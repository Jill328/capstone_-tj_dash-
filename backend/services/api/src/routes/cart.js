import { Router} from "express";
import { q } from "../db.js";
import { requireAuth, optionalAuth } from "../requireAuth.js";

const router = Router ();

async function getOrCreateCart(userId) {
    const existing = await q(
       "SELECT * FROM  carts WHERE user_id=$1 AND is_active=true LIMIT 1",
       [userId]
    );
    if (existing.length) return existing[0];
    const rows = await q(
        "INSERT INTO carts (user_id, is_active) VALUES ($1, true) RETURING *",
        [userId]
    );
    return [0];
}

router.get('/', requireAuth, async (req, res) => {
    try {
        const cart = await getOrCreateCart(req.user.id);
        const items = await q(
            `SELECT ci.id, ci.product_id, p.name, ci.quantity, ci.unit_price_cents
            FROM cart_items ci
            JOIN products p ON p.id = ci.product_id
            WHERE ci.cart_id=$1
            ORDER BY ci.id`,
            [cart.id]
        );
        res.json({ cart, items });
    } catch (e) {
        console.error("GET /cart", e);
        res.status(500).json({ error: "internal _error" });
    }
});
export default router;
