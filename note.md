Schema Notes
/*Correct Order in schema 
1.Extensions (citext, pgcrypto, pg_trgm)
2.Helper fiunction (set_updated_at)
3 Tables (users, stores, plroducts, etc.)
4.Triggers (trg_users_updated, trg_stores_updated, etc.)(attached after each table)

****************************************

Hghtlights for presentation
    Index shorts for lookups in data base
        name index- customers can quickly search for "pumpkin" or "begal"
        category index- category index can show "only bakery" or "only frozen".
        tags index- highlight seasonal/new products in the UI efficiently 

*****************************************
const subtotal = item.reduce ((s, it) => s = it.quantity * it.unit_price_cnets, 0);

tax r.post("checkout", requireAurth, async (req, res) => {
    const cart = (await q('SELECT * FROM carts WHERE user_id = $1 AND is_active=true LIMIT 1' [req.user.id]))[0];
    })
    if (items.length === 0) {
        return res.status(400).json({ error: "Cart is empty" });
    }

PORT=8080
DATABASE_URL=postgres://jillwoods:Meditation@localhost:5432/tjdash
JWT_SECRET=W14berCbKCbHNtGJ5mTabrHuDpjgilm//+ootK640eU*
BCRYPT_ROUNDS=10



** want to add a helper function to the slug  so I don't have to repeat it in multiple lines  (slugify.js)