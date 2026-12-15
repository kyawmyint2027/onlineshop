# 🛍️ OnlineShop5 — Online Shop Website

Next.js နဲ့ ရေးထားတဲ့ အွန်လိုင်းဈေးဆိုင် website ပါ။ Server မလိုဘဲ GitHub Pages ပေါ်မှာ အခမဲ့ တင်ထားလို့ရပါတယ်။

## ပါဝင်တဲ့ အရာများ
- 🏠 ပစ္စည်းစာရင်း၊ Category အလိုက်စစ်ခြင်း၊ ရှာဖွေခြင်း
- 📄 ပစ္စည်းအသေးစိတ် စာမျက်နှာ
- 🛒 ခြင်းတောင်း (ပို့ခ၊ ပမာဏအထက် ပို့ခအခမဲ့)
- 🧾 မှာယူခြင်း — KBZPay / WavePay / AYA Pay / အိမ်ရောက်ငွေချေ (COD)
- 📲 အော်ဒါကို Viber / Telegram / Facebook ကနေ ဆိုင်ဆီပို့ခြင်း
- 🔐 Admin စာမျက်နှာ (`/admin/`, မူလ PIN `1234`) — ဆိုင်အမည်၊ အရောင်၊ ပစ္စည်း၊ ငွေပေးချေမှု ပြင်ရန်

## ဆိုင်အချက်အလက် ပြင်နည်း
ဆိုင်အမည်၊ ပစ္စည်း၊ ငွေပေးချေမှု အားလုံး **`shop.config.json`** ဖိုင်တစ်ခုတည်းမှာ ရှိပါတယ်။

1. Website ရဲ့ `/admin/` ကိုဝင်ပြီး ပြင်ပါ (browser ထဲမှာ ချက်ချင်းမြင်ရ)
2. "🚀 Website ပေါ်တင်ရန်" tab ကနေ `shop.config.json` ကို download လုပ်ပါ
3. GitHub မှာ `shop.config.json` ကိုဖွင့် → ✏️ Edit → အစားထိုး → **Commit changes**
4. ၁-၂ မိနစ်အတွင်း website အလိုအလျောက် update ဖြစ်ပါမယ်

ပစ္စည်းပုံတွေကို `public/images/` ထဲ upload လုပ်ပြီး ပုံ link မှာ `/images/ဖိုင်နာမည်.jpg` လို့ထည့်ပါ။

> ⚠️ Admin PIN က ရိုးရှင်းတဲ့ ကာကွယ်မှုသာဖြစ်ပါတယ်။ အော်ဒါတွေကို server မှာ မသိမ်းသေးလို့ Viber/Telegram ကနေ လက်ခံရပါမယ်။

## GitHub Pages ဖွင့်နည်း (တစ်ခါပဲလုပ်ရ)
Repo → **Settings** → **Pages** → Source မှာ **GitHub Actions** ရွေးပါ။

## onlineshop5.com domain ချိတ်နည်း
1. Domain ဝယ်ထားတဲ့ နေရာ (DNS) မှာ ဒီ record တွေထည့်ပါ:
   - `A` record `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record `www` → `<github-username>.github.io`
2. Repo → **Settings** → **Pages** → Custom domain မှာ `onlineshop5.com` ထည့် → Save
3. DNS အလုပ်လုပ်ပြီးရင် **Enforce HTTPS** ကို အမှန်ခြစ်ပါ

## စက်ထဲမှာ စမ်းကြည့်နည်း
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # out/ ထဲမှာ static website ထွက်လာမယ်
```

## အခြားဆိုင်ရှင်တွေအတွက် ရောင်းချင်ရင်
ဒီ repo ကို copy (Use this template / fork) လုပ်ပြီး `shop.config.json` ကိုပဲ ပြင်ပေးရုံနဲ့ ဆိုင်အသစ်တစ်ခု ရပါပြီ။
