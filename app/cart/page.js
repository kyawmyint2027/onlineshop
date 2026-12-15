"use client";
import Link from "next/link";
import { useStore, money } from "../../lib/store";
import ProductImage from "../ProductImage";
import Summary from "../Summary";

export default function Cart() {
  const { config, cartItems, updateQty, subtotal, deliveryFee, ready } = useStore();
  if (!ready) return null;

  if (cartItems.length === 0)
    return (
      <div className="empty">
        <p>🛒 ခြင်းတောင်းထဲမှာ ပစ္စည်းမရှိသေးပါ။</p>
        <Link href="/" className="btn">ဈေးဝယ်ရန်</Link>
      </div>
    );

  return (
    <div>
      <h1>ခြင်းတောင်း</h1>
      <div className="cart-list">
        {cartItems.map(({ id, qty, product }) => (
          <div key={id} className="cart-row">
            <ProductImage product={product} size="sm" />
            <div className="grow">
              <strong>{product.name}</strong>
              <div className="muted">{money(product.price, config)}</div>
            </div>
            <div className="qty">
              <button onClick={() => updateQty(id, qty - 1)}>−</button>
              <span>{qty}</span>
              <button onClick={() => updateQty(id, Math.min(product.stock || 999, qty + 1))}>+</button>
            </div>
            <div className="line-total">{money(product.price * qty, config)}</div>
            <button className="link-danger" onClick={() => updateQty(id, 0)}>ဖျက်</button>
          </div>
        ))}
      </div>
      <Summary subtotal={subtotal} deliveryFee={deliveryFee} config={config} />
      <Link href="/checkout/" className="btn btn-block">မှာယူရန် ဆက်သွားမယ် →</Link>
    </div>
  );
}
