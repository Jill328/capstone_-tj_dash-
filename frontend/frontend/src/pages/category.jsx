import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProducts} from "../lib/api"
import { addToCart } from "../lib/cart"
import ProductCard  from "../components/product-card"
import React from "react";

export default function CategoryPage() {
    const { slug } = useParams ()
    const [products, setProducts] =useState([])
    const [error, setError] =useState("")
    const [loading, setloading] =useState(true)

 useEffect(()=> {
        let alive = true
        ;(async () => {
            try {
                const all = await getProducts()
                if (alive) setProducts(all)
                } catch (e) {
                if (alive) setError(String(e))
                } finally {
                if (alive) setloading(false)
                }
        })()
        return () => { alive = false }
 }, [])

 const filtered = products.filter(p =>
   (p.category?.slug || p.category_slug || p.category || "" )
   .toLowerCase()
   .replace(/[^a-z0-9]+/g, "-")
   .replace(/(^-|-$)/g, "") === slug
 )

 if (loading) return <div style={{ padding:20 }}>Loading...</div>
 if (error)   return <div style={{ padding:20, border:"1px solid #c00", borderRadius:8 }}>Error: {error}</div>
 if (filtered.length === 0) return <div style ={{ padding:20 }}>No products in this category.</div>

 return (
    <div style={{ padding:20 }}>
        <h2>{slug.replace(/-/g, " ").toUpperCase()}</h2>
        <div style={{
            display:"grid",
            gap:16,
            gridTemplateColumns:"repeat(auto-fill, minmax(200px,1fr))", marginTop:12
        }}>
            {filtered.map(p => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
            {filtered.map(p => (
                <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
        </div>
    </div>
 )
}