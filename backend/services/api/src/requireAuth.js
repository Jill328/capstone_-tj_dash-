import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev_fallback_secret";
const JWT_ISSUER = process.env.JWT_ISSUER || undefined;
const JWT_AUDIENCE = process.env.JWT_AUDIENCE || undefined;

export function requireAuth(req, res, next) {
    const hdr = req.headers.authorization || "";
    const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
    if (!token) {
        return res.status(401).json({ error: "missing_bearer_token" });
}

    try {
        const payload = jwt.verify(token, JWT_SECRET, {
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
        });

req.user  = {
        id: payload.id,
        role: payload.role,
        store_ids: payload.store_ids || [],
    };

    return next();
  } catch {
    return res.status(401).json({ error: "invalid or expired token"});
  } 
}


export function optionalAuth(req,_res, next) {
    const hdr = req.headers.authorization || "";
    const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
    if (!token) 
        return next();

    try {
        const payload = jwt.verify(token, JWT_SECRET, {
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
        });

req.user  = {
        id: payload.id,
        role: payload.role,
        store_ids: payload.store_ids || [],
    };
} catch {
    //ignore invalid/expired token
}
    return next();    
}

