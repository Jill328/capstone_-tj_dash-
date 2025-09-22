import { useState } from "react"
import { addToCart } from "../lib/cart";

export default function ProductCard({ product = {} }) {
    const [qty, setQty] = useState(1);
    const [adding, setAdding] = useState(false);
    const [added, setAdded] = useState(false);


   const { name = "Unnamed", image_url, imageUrl } = product;

   const raw =
     product.price ??
     product.unitPrice ??
     product.unit_amount ?? product.unitAmount ??
     product.amount ??
     product.cost ??
     0;

    const displayPrice = Number(raw) > 1000 ? Number(raw) / 100 : Number (raw);
    const safePrice = Number.isFinite(displayPrice) ? displayPrice : 0;
    
    const id=
            product.id || 
            product._id ||
            product.sku ||
            product.slug ||
            (name + "|" + (image_url || imageUrl || product.image || product.img || ""));


    function handleQtyChange(e) {
        const n = Math.max(1, Number(e.target.value) || 1);
        setQty(n);    
    }

    function handleAdd() {
        if (adding) return;
        setAdding(true);

        addToCart({
            id,
            name,
            price: safePrice,
            qty: Number(qty) || 1,
            image_url: image_url || imageUrl || product.image || product.img || "",     
        });
       

        setAdded(true);
        setTimeout(() => setAdded(false), 900);
        setTimeout(() => setAdding(false), 250);
    }

    return (
        <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
           <img 
           src={image_url || imageUrl || "https://via.placeholder.com/300x200?text=Product"}
           alt={name}
           style={{ 
            width:"100%", 
            height:160, 
            objectFit:"cover", 
            borderRadius:8, 
            marginBottom:8,
         }}
        />

        <div style={{ fontWeight:600, marginBottom: 4 }}>{name}</div>
        <div style={{ color:"#333",  marginBottom: 8 }}>${safePrice.toFixed(2)}</div>
       
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={handleQtyChange}
              style={{ width: 64, padding:"6px 8px" }}
            />

            <button
             onClick={handleAdd}
             disabled={adding}
             style={{ 
                padding:"8px 12px", 
                border: "1px solid #ddd", 
                borderRadius: 8, 
                background: added ? "#0f766e" :  "#222", 
                color:"#fff",
                cursor: adding ? "default" : "pointer",
                transform: adding ? "scale(0.98)" : "scale(1)",
                transition: "background 120ms, transform 120ms, opacity 120ms",
                opacity: adding ? 0.8 : 1,
            }}
            >
                {added ? "Added " : adding ? "Adding..." : "Add to Cart"}
            
            </button>
        </div>
    </div>
    );
}