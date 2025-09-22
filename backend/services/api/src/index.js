import express from "express";
import cors from "cors";
import morgan from "morgan";
import "dotenv/config";


//temp to test .env is loading
console.log("ENV CHECK:", {
    HAS_URL: !!process.env.DATABASE_URL,
    HAS_JWT: !!process.env.JWT_SECRET,
    PGHOST: process.env.PGHOST || null,
});

import { q } from "./db.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./requireAuth.js";
import storesRouter from "./routes/stores.js";
import productsRouter from "./routes/products.js";
import cartRouter from "./routes/cart.js";


const app = express();

/*Middleware*/
app.use(cors({ origin: true, credentials: true }));
app.use(morgan("dev"));
app.use(express.json());

/*Routes*/
app.use("/auth", authRouter);
app.use("/stores", storesRouter);
app.use("/products", productsRouter);
app.use("/cart", cartRouter);

/*Health check route*/
app.get("/health", (_req, res) => res.json({ ok: true }));

app.get("/healthz", async (_req, res) => {
    try {
        await q("SELECT 1");
        res.json({ ok: true });
    } catch (err) {   
        console.error("Healthz DB check failed:", err.message);
        res.status(500).json({ ok: false, error:  err.message});
    }
});

/*test route*/
app.get("/users",  async (_req, res) => {
    try {
        const rows = await 
          q("SELECT id, email, role FROM users LIMIT 5");
          res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error"});
    }
});

/*protected route*/
app.get("/me", requireAuth, (req, res) => {
    res.json({
        message: "This is a protected route",
        user: req.user});
    });

/*global error handler*/
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Server error" });
    });

/*start server*/
const PORT = process.env.PORT || 8080;
const server = app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
});     

//*adding graceful shutdown so the port is freed on restart stop*/
function shutdown(signal) {
    console.log(`\nReceived ${signal}, closing server...`);
    server.close(() => {
        console.log("Server closed.");
        process.exit(0);
    });
    setTimeout(() => process.exit(0), 3000).unref();
}
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err);
    shutdown("uncaughtException");
});
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection:", err);
    shutdown("unhandledRejection");
});

