import { Router} from "express";
import { q } from "../db.js";
import { requireAuth, optionalAuth } from "../requireAuth.js";

const router = Router ();

//only shoppers and admins change products
function canManageProducts(user) {
    return user && (user.role === "shopper" || user.role === "admin");
    }   

router.use(optionalAuth);

router.get("/", async (req, res) => {
  try {
    const { 
        q: search,
        category, 
        store_id,
        is_active,
        limit = 50, 
        offset= 0, 
        sort = "name" , 
        ids,
        } = req.query;

    const where = [];
    const params = []; 
    
    if (store_id != null) {
        params.push(store_id); 
        where.push(`store_id = $${params.length}`);
    }

    if (is_active != null) {
        params.push(String(is_active).toLowerCase()==="true");
        where.push(`is_active = $${params.length}`);
    } else {
        where.push("is_active = true");
    }
    if (category) {
        params.push(category);
        where.push(`category = $${params.length}`);
    }
    if (search) {
        params.push(`%${search}%`);
        const p = `$${params.length}`;
        where.push(`(name ILIKE ${p} OR description ILIKE ${p} OR category ILIKE ${p} OR tags::text ILIKE ${p})`);
    }
    if (ids) {
         const list = String(ids).split(",").map(s => s.trim()).filter(Boolean); 
        if(list.length) {
        const base = params.length;
        const ph = list.map((_, i) => `$${base + i + 1}`).join(",");
        params.push(...list);
        where.push(`id IN (${ph})`);
        }
    }
    const orderMap = {
        name: "name",
        "-name": "name DESC",
        price: "base_price_cents",
        "-price": "base_price_cents DESC",
        created_at: "created_at",
        "-created_at": "created_at DESC",
    };

    const orderBy = orderMap[String(sort)] || "name";

    const L = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 200);
    const O = Math.max(parseInt(offset, 10) || 0, 0);

    const sql = `SELECT * FROM products ${where.length ? "WHERE " +       where.  join(" AND ") : ""} ORDER BY ${orderBy} LIMIT $${params.length + 1} 
    OFFSET $${params.length + 2}`;
    const rows = await q(sql, [...params, L, O]);

    res.json(rows);
  } catch (err) {
    console.error("GET /products error", err);
    res.status(500).json({ error: "internal_error"});
    }
    });

    router.get("/:id", async (req, res) => {
    try {
      const { id } = req.params; 
      const rows = await q(`SELECT * FROM products WHERE id = $1 AND    is_active = true LIMIT 1`, [id]);
      if (!rows.length) return res.status (404).json({ error: "not_found"});
      res.json(rows[0]);
    } catch (err) {
      console.error("GET /products/:id error", err);
      res.status(500).json({ error: "internal_error"});
    }
    });

router.post("/", requireAuth, async (req, res) => {
    try{
     if (!canManageProducts(req.user)) {
        return res.status(403).json({ error: "forbidden: only shoppers and admins can manage products"});
    }
    const storeRow = (await q(`SELECT id FROM stores LIMIT 1`))[0];
if (!storeRow) {
    return res.status(400).json({ error: "no_store_defined"});
    }
    const onlyStoreId = storeRow.id;

const {
        id,
        name,
        category,
        base_price_cents,
        description = null,
        image_url = null,
        unit = null,
        size_label = null,
        tags = [],
        dietary_flags = [],
        is_active = true,
    } = req.body;    

    if(!id || !name || !category || base_price_cents ==null) {
        return res.status(400).json({ error: "missing required fields"});
    }

     const rows = await q(
        `INSERT INTO products
        (id, store_id, name, description, category, tags, dietary_flags, image_url, unit, size_label, base_price_cents, is_active)
        VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7,::jsonb, $8, $9, $10, $11, $12)
        RETURNING *`,

    [
        id, 
        onlyStoreId, 
        name,
        description, 
        category, 
        JSONstringify(tags),
        JSON.stringify(dietary_flags), 
        image_url,
        unit,
        size_label, 
        base_price_cents, 
        is_active,
        ]
    );

        res.status(201).json(rows[0]);
      } catch (err) {
        console.error("POST/products error", err);
        if (err?.code === "23505") 
            return res.status(409).json({ error: "conflict: product id already exists"});
        if (err?.code === "23503") 
            return res.status(400).json({error: "invalid store_id (foreign key)"});
        res.status(500).json({error: "internal_error" });
    }
});
 
router.patch("/:id", requireAuth, async (req, res) => {
    try {
        if (!canManageProducts(req.user)) {
            return res.status(403).json({error: "forbidden: only shoppers and admins can manage products"});
        }

    const { id } = req.params;
    const allowed=[
        "name", 
        "description", 
        "category",
        "tags", 
        "dietary_flags",
        "image_url", 
        "unit", 
        "size_label", 
        "base_price_cents", 
        "is_active", 
    ];

     const entries = Object.entries(req.body).filter(([k]) => allowed.includes (k));
     if (!entries.length) return res.status(400).json({ error: "no updatable fields provided"});

     const sets = [];
     const params = [];
     for (const [k, v] of entries) {
        params.push(k === "tags" || k === "dietary_flags" ? JSON.stringify(v) : v);
        const idx = `$${params.length}`;
        const cast = (k === "tags" || k === "dietary_flags") ? "::jsonb" : "";
        sets.push(`${k} = ${idx}${cast}`); 
    }
    params.push(id);

    const rows = await q(
        `UPDATE products SET ${sets.join(", ")}, updated_at = NOW() WHERE = id $${params.length} RETURNING *`,params 
    );
    if (!rows.length) return res.status(404).json({ error: "not_found"});
    res.json(rows[0]);
} catch (err) {
    console.error("PATCH /products/:id error", err);
    if (err?.code === "23503") return res.status(400).json({ error: "invalid store_id (foreign key)"});
    res.status(500).json({ error: "internal-error"});
}
});

router.delete("/:id", requireAuth, async (req, res) => {
    try {
      if (!canManageProducts(req.user)) {
        return res.status(403).json({error: "forbidden: only shoppers and admins can manage products"});
      }
      const { id } = req.params;
      const rows = await q(`UPDATE products SET is_active = false, updated_at = NOW() WHERE id = $1 RETURNING *`, [id]);
      res.json(rows[0]);
    } catch (err) {
        console.error("DELETE /products/:id error", err);
        res.status(500).json({ error: "internal_error"});
    }
    });
export default router; 