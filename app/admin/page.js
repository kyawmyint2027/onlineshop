"use client";
import { useState } from "react";
import { useStore, money } from "../../lib/store";

const TABS = [
  ["shop", "🏪 ဆိုင်အချက်အလက်"],
  ["products", "📦 ပစ္စည်းများ"],
  ["payments", "💳 ငွေပေးချေမှု"],
  ["orders", "🧾 အော်ဒါများ"],
  ["publish", "🚀 Website ပေါ်တင်ရန်"],
];

export default function Admin() {
  const { config, ready } = useStore();
  const [pin, setPin] = useState("");
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("shop");

  if (!ready) return null;

  if (!ok)
    return (
      <form className="login" onSubmit={(e) => { e.preventDefault(); if (pin === String(config.shop.adminPin)) setOk(true); else alert("PIN မှားနေပါတယ်"); }}>
        <h1>🔐 Admin</h1>
        <input className="input" type="password" placeholder="PIN" value={pin} onChange={(e) => setPin(e.target.value)} />
        <button className="btn btn-block">ဝင်မည်</button>
      </form>
    );

  return (
    <div>
      <h1>Admin စီမံခန့်ခွဲမှု</h1>
      <div className="chips tabs">
        {TABS.map(([k, label]) => (
          <button key={k} className={`chip ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>
      {tab === "shop" && <ShopTab />}
      {tab === "products" && <ProductsTab />}
      {tab === "payments" && <PaymentsTab />}
      {tab === "orders" && <OrdersTab />}
      {tab === "publish" && <PublishTab />}
    </div>
  );
}

function Field({ label, value, onChange, type = "text", hint }) {
  return (
    <label>
      {label}
      <input className="input" type={type} value={value ?? ""} onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)} />
      {hint && <small className="muted">{hint}</small>}
    </label>
  );
}

function ShopTab() {
  const { config, setConfig } = useStore();
  const s = config.shop;
  const set = (k) => (v) => setConfig({ ...config, shop: { ...s, [k]: v } });
  return (
    <div className="panel form-grid">
      <Field label="ဆိုင်အမည်" value={s.name} onChange={set("name")} />
      <Field label="Logo (Emoji)" value={s.logoEmoji} onChange={set("logoEmoji")} />
      <Field label="ဆောင်ပုဒ်" value={s.tagline} onChange={set("tagline")} />
      <label>အဓိကအရောင်<input className="input color" type="color" value={s.primaryColor} onChange={(e) => set("primaryColor")(e.target.value)} /></label>
      <Field label="ငွေကြေး" value={s.currency} onChange={set("currency")} />
      <Field label="ဖုန်း" value={s.phone} onChange={set("phone")} />
      <Field label="Viber နံပါတ်" value={s.viber} onChange={set("viber")} hint="ဥပမာ +959xxxxxxxxx" />
      <Field label="Telegram username" value={s.telegram} onChange={set("telegram")} hint="@ မပါဘဲ" />
      <Field label="Facebook Page link" value={s.facebook} onChange={set("facebook")} />
      <Field label="လိပ်စာ" value={s.address} onChange={set("address")} />
      <Field label="ပို့ခ" type="number" value={s.deliveryFee} onChange={set("deliveryFee")} />
      <Field label="ဒီပမာဏအထက် ပို့ခအခမဲ့" type="number" value={s.freeDeliveryOver} onChange={set("freeDeliveryOver")} hint="0 ဆိုရင် မသုံးပါ" />
      <Field label="Admin PIN" value={s.adminPin} onChange={set("adminPin")} />
      <label>
        Categories (ကော်မာခြား)
        <input className="input" value={config.categories.join(", ")} onChange={(e) => setConfig({ ...config, categories: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} />
      </label>
    </div>
  );
}

function ProductsTab() {
  const { config, setConfig } = useStore();
  const [edit, setEdit] = useState(null);

  const save = (p) => {
    const exists = config.products.some((x) => x.id === p.id);
    const products = exists ? config.products.map((x) => (x.id === p.id ? p : x)) : [...config.products, p];
    setConfig({ ...config, products });
    setEdit(null);
  };
  const remove = (id) => {
    if (confirm("ဒီပစ္စည်းကို ဖျက်မှာလား?")) setConfig({ ...config, products: config.products.filter((x) => x.id !== id) });
  };

  if (edit) return <ProductForm initial={edit} categories={config.categories} onSave={save} onCancel={() => setEdit(null)} />;

  return (
    <div className="panel">
      <button className="btn" onClick={() => setEdit({ id: "p" + Date.now(), name: "", price: 0, category: config.categories[0] || "", emoji: "📦", image: "", description: "", stock: 10 })}>
        + ပစ္စည်းအသစ်ထည့်
      </button>
      <table className="table">
        <thead><tr><th></th><th>အမည်</th><th>ဈေး</th><th>လက်ကျန်</th><th></th></tr></thead>
        <tbody>
          {config.products.map((p) => (
            <tr key={p.id}>
              <td>{p.image ? <img src={p.image} alt="" className="thumb" /> : p.emoji}</td>
              <td>{p.name}<div className="muted">{p.category}</div></td>
              <td>{money(p.price, config)}</td>
              <td>{p.stock}</td>
              <td className="nowrap">
                <button className="link" onClick={() => setEdit(p)}>ပြင်</button>
                <button className="link-danger" onClick={() => remove(p.id)}>ဖျက်</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductForm({ initial, categories, onSave, onCancel }) {
  const [p, setP] = useState(initial);
  const set = (k) => (v) => setP({ ...p, [k]: v });
  return (
    <form className="panel form-grid" onSubmit={(e) => { e.preventDefault(); if (p.name) onSave(p); }}>
      <Field label="ပစ္စည်းအမည်" value={p.name} onChange={set("name")} />
      <Field label="ဈေးနှုန်း" type="number" value={p.price} onChange={set("price")} />
      <label>
        Category
        <select className="input" value={p.category} onChange={(e) => set("category")(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <Field label="လက်ကျန်" type="number" value={p.stock} onChange={set("stock")} />
      <Field label="Emoji (ပုံမရှိရင်)" value={p.emoji} onChange={set("emoji")} />
      <Field label="ပုံ link (URL)" value={p.image} onChange={set("image")} hint="public/images/ ထဲထည့်ထားရင် /images/xxx.jpg" />
      <label className="span2">
        ဖော်ပြချက်
        <textarea className="input" rows={3} value={p.description} onChange={(e) => set("description")(e.target.value)} />
      </label>
      <div className="row span2">
        <button className="btn">သိမ်းမည်</button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>မလုပ်တော့ပါ</button>
      </div>
    </form>
  );
}

function PaymentsTab() {
  const { config, setConfig } = useStore();
  const update = (i, k, v) => setConfig({ ...config, payments: config.payments.map((p, j) => (j === i ? { ...p, [k]: v } : p)) });
  return (
    <div className="panel">
      {config.payments.map((p, i) => (
        <div key={p.id} className="pay-admin">
          <label className="row"><input type="checkbox" checked={p.enabled} onChange={(e) => update(i, "enabled", e.target.checked)} /> <strong>{p.name}</strong> ဖွင့်ထားမည်</label>
          <div className="form-grid">
            <Field label="အမည်" value={p.name} onChange={(v) => update(i, "name", v)} />
            <Field label="အကောင့်အမည်" value={p.accountName} onChange={(v) => update(i, "accountName", v)} />
            <Field label="ဖုန်း/အကောင့်နံပါတ်" value={p.accountNumber} onChange={(v) => update(i, "accountNumber", v)} />
            <Field label="မှတ်ချက်" value={p.note} onChange={(v) => update(i, "note", v)} />
          </div>
        </div>
      ))}
      <button className="btn btn-outline" onClick={() => setConfig({ ...config, payments: [...config.payments, { id: "pay" + Date.now(), name: "ငွေပေးချေမှုအသစ်", accountName: "", accountNumber: "", note: "", enabled: true }] })}>
        + နည်းလမ်းအသစ်ထည့်
      </button>
    </div>
  );
}

const STATUS = { new: "အသစ်", paid: "ငွေရပြီး", shipped: "ပို့ပြီး", done: "ပြီးဆုံး", cancelled: "ပယ်ဖျက်" };

function OrdersTab() {
  const { config, orders, updateOrders } = useStore();
  return (
    <div className="panel">
      <p className="notice">
        ℹ️ ဒီ website က server မပါသေးလို့ ဒီစာရင်းမှာ <strong>ဒီစက်ပေါ်က</strong> တင်ထားတဲ့ အော်ဒါတွေပဲ ပေါ်ပါတယ်။ ဝယ်သူတွေရဲ့ အော်ဒါကို Viber / Telegram / Facebook ကနေ လက်ခံရပါမယ်။
      </p>
      {orders.length === 0 && <p className="muted">အော်ဒါ မရှိသေးပါ။</p>}
      {orders.map((o) => (
        <div key={o.id} className="order-card">
          <div className="row between">
            <strong>{o.id}</strong>
            <select className="input small" value={o.status} onChange={(e) => updateOrders(orders.map((x) => (x.id === o.id ? { ...x, status: e.target.value } : x)))}>
              {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div className="muted">{new Date(o.date).toLocaleString()} · {o.paymentName}</div>
          <div>{o.customer.name} · {o.customer.phone} · {o.customer.address}</div>
          <div>{o.items.map((i) => `${i.name}×${i.qty}`).join(", ")}</div>
          <strong>{money(o.total, config)}</strong>
        </div>
      ))}
    </div>
  );
}

function PublishTab() {
  const { config, setConfig, resetConfig } = useStore();
  const download = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "shop.config.json";
    a.click();
  };
  const upload = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    f.text().then((t) => {
      try { setConfig(JSON.parse(t)); alert("ဖိုင်ဖွင့်ပြီးပါပြီ"); } catch { alert("ဖိုင်မှားနေပါတယ်"); }
    });
  };
  return (
    <div className="panel">
      <p className="notice">
        ဒီ Admin မှာ ပြင်လိုက်တာတွေက <strong>ဒီ browser ထဲမှာပဲ</strong> သိမ်းထားတာပါ။ ဝယ်သူအားလုံး မြင်ရအောင်:
      </p>
      <ol>
        <li>အောက်က ခလုတ်နဲ့ <code>shop.config.json</code> ကို download လုပ်ပါ။</li>
        <li>GitHub repo ထဲက <code>shop.config.json</code> ကိုဖွင့် → ✏️ Edit → ဖိုင်ထဲကစာတွေ အစားထိုး → <strong>Commit changes</strong> နှိပ်ပါ။</li>
        <li>၁-၂ မိနစ်အကြာမှာ website အသစ် အလိုအလျောက် တက်လာပါမယ်။</li>
      </ol>
      <div className="row wrap">
        <button className="btn" onClick={download}>⬇️ shop.config.json download</button>
        <label className="btn btn-outline">⬆️ ဖိုင်ဖွင့်ရန်<input type="file" accept=".json" hidden onChange={upload} /></label>
        <button className="btn btn-outline" onClick={() => confirm("ပြင်ထားတာတွေ ပျက်ပြီး မူလအတိုင်း ပြန်ဖြစ်မယ်။ သေချာလား?") && resetConfig()}>↺ မူလအတိုင်းပြန်ထားရန်</button>
      </div>
    </div>
  );
}
