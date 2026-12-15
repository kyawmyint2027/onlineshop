"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore, money } from "../lib/store";
import ProductImage from "./ProductImage";

export default function Home() {
  const { config, addToCart } = useStore();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [added, setAdded] = useState(null);

  const products = config.products.filter(
    (p) => (cat === "all" || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())
  );

  const add = (id) => {
    addToCart(id);
    setAdded(id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <>
      <section className="hero">
        <h1>{config.shop.logoEmoji} {config.shop.name}</h1>
        <p>{config.shop.tagline}</p>
        {config.shop.freeDeliveryOver > 0 && (
          <p className="hero-note">🚚 {money(config.shop.freeDeliveryOver, config)} အထက် ဝယ်ရင် ပို့ခ အခမဲ့</p>
        )}
      </section>

      <div className="toolbar">
        <input className="input" placeholder="🔍 ပစ္စည်းရှာရန်..." value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="chips">
          <button className={`chip ${cat === "all" ? "active" : ""}`} onClick={() => setCat("all")}>အားလုံး</button>
          {config.categories.map((c) => (
            <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      {products.length === 0 && <p className="empty">ပစ္စည်း မတွေ့ပါ။</p>}

      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <Link href={`/product/?id=${p.id}`}><ProductImage product={p} /></Link>
            <div className="card-body">
              <Link href={`/product/?id=${p.id}`} className="card-title">{p.name}</Link>
              <div className="price">{money(p.price, config)}</div>
              {p.stock > 0 ? (
                <button className="btn" onClick={() => add(p.id)}>{added === p.id ? "✓ ထည့်ပြီး" : "ခြင်းတောင်းထဲထည့်"}</button>
              ) : (
                <button className="btn btn-disabled" disabled>ပစ္စည်းကုန်နေပါသည်</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
