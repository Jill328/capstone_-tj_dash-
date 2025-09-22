
import React from "react";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {getProducts } from "../lib/api"


const slugify = (s) => 
    String(s || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g,"-")
        .replace(/(^-|-$)/g,"")

const titleize = (s) => 
    String(s || "")
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())

const categoryFromProduct = (p) =>
    p.category?.slug || p.category_slug || p.categorySlug || p.category || p.category_name || p.categoryName || null

export default function CategoriesPage() {
    const [cats, setcats] =useState([])
    const [error, setError] =useState("")
    const [loading, setloading] =useState(true)

    useEffect(()=> {
        let alive = true
        ;(async () => {
            try {
                const products = await getProducts()
                const set = new Map()
                for (const p of products) {
                    const raw = categoryFromProduct(p) || fallbackFromName(p.name)
                    if (!raw) continue
                    const slug = slugify(raw)
                    if (!set.has(slug)) set.set(slug, titleize(raw))
                }

                //fallback set if nothing 
                if (set.size ===0) {
                    ;["fruits", "vegetables", "dairy", "bakery"].forEach(s => set.set(slugify(s), titleize(s)))                    
                    }
                if (alive) setcats([...set.entries()].map(([slug, name]) => ({ slug, name })))
                } catch (e) {
                if (alive) setError(String(e))
                } finally {
                if (alive) setloading(false)
                }
            })()
          return () => { alive = false }
    }, [])

    if (loading) return <div style={{ padding:20 }}>Loading...</div>
    if (error)   return <div style={{ padding:20, border:"1px solid #c00", borderRadius:8 }}>Error: {error}</div>

    return (
        <div style={{ padding:20 }}>
            <h2> Shop by Category</h2>
            <div style= {{ display: "grid", gap:16, gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))" , marginTop:12 }}>
                {cats.map(c => (
                    <Link key={c.slug} to={`/categories/${c.slug}`} style={{ textDecoration:"none", color:"inherit"}}>
                     <div style={{ border:"1px solid #eee", borderRadius:12, padding:16, textAlign:"center"}}>
                        <div style={{ fontSize:18, fontWeight:600 }}>{c.name}</div>
                     </div>
                     </Link>
                ))}
                </div>
                </div>
    )
}
//testing purposes
function fallbackFromName(name="") {
    const n = name.toLowerCase()
  if (/\b(apple|banana|orange|berry|grape)\b/.test(n)) return "fruits"
  if (/\b(lettuce|spinach|kale|carrot|broccoli)\b/.test(n)) return "vegetables"
  if (/\b(milk|cheese|yogurt|butter)\b/.test(n)) return "dairy"
  if (/\b(bread|bagel|croissant|muffin)\b/.test(n)) return "bakery"
  return null
    
}


