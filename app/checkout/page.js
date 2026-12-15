"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore, money } from "../../lib/store";
import Summary from "../Summary";

function orderText(order, config) {
  const lines = order.items.map((i) => `- ${i.name} x${i.qty} = ${money(i.price * i.qty, config)}`);
  return [
    `🛍️ ${config.shop.name} - အော်ဒါ ${order.id}`,
    `အမည်: ${order.customer.name}`,
    `ဖုန်း: ${order.customer.phone}`,
    `လိပ်စာ: ${order.customer.address}`,
    order.customer.note ? `မှတ်ချက်: ${order.customer.note}` : null,
    "",
    ...lines,
    `ပို့ခ: ${money(order.deliveryFee, config)}`,
    `စုစုပေါင်း: ${money(order.total, config)}`,
    `ငွေပေးချေမှု: ${order.paymentName}`,
  ].filter((l) => l !== null).join("\n");
}

export default function Checkout() {
  const { config, cartItems, subtotal, deliveryFee, clearCart, saveOrder, ready } = useStore();
  const payments = config.payments.filter((p) => p.enabled);
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "", payment: "" });
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  if (!ready) return null;

  if (order) {
    const text = orderText(order, config);
    const pay = config.payments.find((p) => p.id === order.payment);
    const s = config.shop;
    return (
      <div className="confirm">
        <h1>✅ အော်ဒါ လက်ခံရရှိပါပြီ</h1>
        <p>အော်ဒါနံပါတ်: <strong>{order.id}</strong></p>
        {pay && pay.accountNumber && (
          <div className="pay-box">
            <strong>{pay.name}</strong> ဖြင့် <strong>{money(order.total, config)}</strong> လွှဲပေးပါ
            <div>အကောင့်အမည်: {pay.accountName}</div>
            <div>ဖုန်း/အကောင့်: <strong>{pay.accountNumber}</strong></div>
            {pay.note && <div className="muted">{pay.note}</div>}
          </div>
        )}
        <p>အော်ဒါအတည်ပြုရန် အောက်ပါ အချက်အလက်ကို ဆိုင်သို့ ပို့ပေးပါ။</p>
        <pre className="order-text">{text}</pre>
        <div className="row wrap">
          <button className="btn" onClick={() => { navigator.clipboard.writeText(text); setCopied(true); }}>
            {copied ? "✓ ကူးပြီး" : "📋 စာသားကူးရန်"}
          </button>
          {s.viber && <a className="btn btn-viber" href={`viber://chat?number=${encodeURIComponent(s.viber)}`}>Viber ဖြင့်ပို့ရန်</a>}
          {s.telegram && <a className="btn btn-telegram" href={`https://t.me/${s.telegram}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Telegram ဖြင့်ပို့ရန်</a>}
          {s.facebook && <a className="btn btn-outline" href={s.facebook} target="_blank" rel="noreferrer">Facebook Page</a>}
          {s.phone && <a className="btn btn-outline" href={`tel:${s.phone}`}>📞 ဖုန်းခေါ်ရန်</a>}
        </div>
        <Link href="/" className="back">← ဈေးဆက်ဝယ်ရန်</Link>
      </div>
    );
  }

  if (cartItems.length === 0)
    return <p className="empty">ခြင်းတောင်းထဲမှာ ပစ္စည်းမရှိပါ။ <Link href="/">ဈေးဝယ်ရန်</Link></p>;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) return setError("အမည်၊ ဖုန်း၊ လိပ်စာ ဖြည့်ပေးပါ။");
    if (!form.payment) return setError("ငွေပေးချေမည့်နည်းလမ်း ရွေးပေးပါ။");
    const pay = config.payments.find((p) => p.id === form.payment);
    const o = {
      id: "OS" + Date.now().toString().slice(-7),
      date: new Date().toISOString(),
      customer: { name: form.name, phone: form.phone, address: form.address, note: form.note },
      items: cartItems.map((i) => ({ id: i.id, name: i.product.name, price: i.product.price, qty: i.qty })),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      payment: form.payment,
      paymentName: pay?.name,
      status: "new",
    };
    saveOrder(o);
    clearCart();
    setOrder(o);
  };

  return (
    <form className="checkout" onSubmit={submit}>
      <div>
        <h1>မှာယူရန်</h1>
        <label>အမည် *<input className="input" value={form.name} onChange={set("name")} /></label>
        <label>ဖုန်းနံပါတ် *<input className="input" type="tel" value={form.phone} onChange={set("phone")} /></label>
        <label>ပို့ရမည့်လိပ်စာ *<textarea className="input" rows={3} value={form.address} onChange={set("address")} /></label>
        <label>မှတ်ချက်<input className="input" value={form.note} onChange={set("note")} placeholder="Size, အရောင် စသည်" /></label>
        <h3>ငွေပေးချေမှု</h3>
        <div className="pay-options">
          {payments.map((p) => (
            <label key={p.id} className={`pay-option ${form.payment === p.id ? "active" : ""}`}>
              <input type="radio" name="payment" value={p.id} checked={form.payment === p.id} onChange={set("payment")} />
              <div>
                <strong>{p.name}</strong>
                {p.accountNumber && <div className="muted">{p.accountName} · {p.accountNumber}</div>}
                {p.note && <div className="muted">{p.note}</div>}
              </div>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3>အော်ဒါ အကျဉ်း</h3>
        {cartItems.map((i) => (
          <div key={i.id} className="mini-row"><span>{i.product.name} × {i.qty}</span><span>{money(i.product.price * i.qty, config)}</span></div>
        ))}
        <Summary subtotal={subtotal} deliveryFee={deliveryFee} config={config} />
        {error && <p className="error">{error}</p>}
        <button className="btn btn-block" type="submit">အော်ဒါတင်မည်</button>
      </div>
    </form>
  );
}
