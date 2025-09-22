import 'dotenv/config';
import pg from "pg";
const { Pool } = pg;

   const  pool = new Pool({
        host: process.env.PGHOST || "localhost",
        port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
        database: process.env.PGDATABASE || "tjdash",
        user: process.env.PGUSER || "jillwoods",
        password: String(process.env.PGPASSWORD ?? "Meditation"),
        ssl: false,
    });

export async function q(text, params = []) {
    const res = await pool.query(text, params);
    return res.rows;        
}


