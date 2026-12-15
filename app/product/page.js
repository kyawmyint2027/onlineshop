"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore, money } from "../../lib/store";
import ProductImage from "../ProductImage";

function ProductView() {
  const id = useSearchParams().get("id");
  const { config, addToCart, ready } = useStore();
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);
  const p = config.products.find((x) => x.id === id);

  if (!ready) return null;
  if (!p) return <p className="empty">ပစ္စည်း မတွေ့ပါ။ <Link href="/">ပြန်သွားရန်</Link></p>;

  return (
    <div className="product-page">
      <ProductImage product={p} size="lg" />
      <div>
        <p className="muted">{p.category}</p>
        <h1>{p.name}</h1>
        <div className="price big">{money(p.price, config)}</div>
        <p>{p.description}</p>
        <p className="muted">{p.stock > 0 ? `လက်ကျန် ${p.stock} ခု` : "ပစ္စည်းကုန်နေပါသည်"}</p>
        {p.stock > 0 && (
          <div className="row">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(p.stock, qty + 1))}>+</button>
            </div>
            <button className="btn" onClick={() => { addToCart(p.id, qty); setDone(true); }}>ခြင်းတောင်းထဲထည့်</button>
          </div>
        )}
        {done && <p className="success">✓ ထည့်ပြီးပါပြီ။ <Link href="/cart/">ခြင်းတောင်းကြည့်ရန်</Link></p>}
      </div>
    </div>
  );
}

export default function ProductPage() {
  return <Suspense><ProductView /></Suspense>;
}
