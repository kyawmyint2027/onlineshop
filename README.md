# ရွှေမြန်မာ — Restaurant Demo Website

မြန်မာ / English / 한국어 ဘာသာ ၃ မျိုးပါ စားသောက်ဆိုင် website နမူနာ။ GitHub Pages ပေါ်မှာ အခမဲ့ run ပြီး Google Sheet နဲ့ ချိတ်ထိန်းလို့ရပါတယ်။

## ပါဝင်တာများ
- Slideshow hero၊ ဆိုင်အကြောင်း၊ Signature ဟင်းပွဲ၊ မီနူး (အမျိုးအစား tab)၊ Gallery၊ ကြိုတင်မှာယူ form၊ FAQ
- **Google Sheet နဲ့ ချိတ်ထိန်းချုပ်ခြင်း** — ဟင်းပွဲ၊ ဈေး၊ ပွဲရေ (stock)၊ ဖွင့်/ပိတ် ကို Sheet ကနေ ပြင်ရုံပဲ
- **ခုံနံပါတ်နဲ့ Order** — ဖုန်းကနေ ခုံရွေးပြီး မှာ၊ Sheet ထဲ ဝင်၊ ပွဲရေ အလိုအလျောက်နုတ်၊ 0 ရောက်ရင် "ကုန်သွားပါပြီ"
- **ခုံဖွင့်/ပိတ်** — Tables sheet မှာ ✓ ဖြုတ်ရင် အဲဒီခုံ မှာလို့မရတော့
- **ငွေလွှဲပြေစာ** — ဝယ်သူ ပြေစာပုံပို့ → Drive ထဲသိမ်း၊ Sheet မှာ အနီရောင် + Email alert → ဆိုင်က "confirmed" ✓ ခြစ် → ဝယ်သူဖုန်းမှာ "လက်ခံရရှိပါပြီ" popup ပေါ်

`API_URL` ဗလာထားရင် Demo mode နဲ့ (Sheet မပါဘဲ) အကုန်စမ်းကြည့်လို့ရပါတယ်။

## Google Sheet ချိတ်နည်း (၁၀ မိနစ်)
1. Google Sheet အသစ်ဖွင့် → **Extensions → Apps Script**
2. `google-apps-script.gs` ထဲကစာအကုန် ကူးထည့် → Save
3. အပေါ်က function list မှာ `setup` ရွေး → **Run** (ခွင့်ပြုချက်တောင်းရင် Allow) → Menu / Tables / Orders / Reservations sheet ၄ ခု ပေါ်လာမယ်
4. **Deploy → New deployment → Web app** → Execute as: *Me* · Who has access: *Anyone* → **Deploy** → URL ကူး
5. `index.html` ထဲက `const API_URL = "";` မှာ URL ထည့် → Commit
6. ပြီးပါပြီ — website မီနူးက Sheet အတိုင်း ပြပါမယ်

## Sheet အသုံးပြုပုံ
| Sheet | လုပ်လို့ရတာ |
|---|---|
| Menu | ဟင်းပွဲ ထည့်/ပြင်၊ `stock` = ကျန်ပွဲရေ၊ `available` ✓ ဖြုတ်ရင် ကုန်ပြီ |
| Tables | `open` ✓ ဖြုတ်ရင် အဲဒီခုံ ပိတ် |
| Orders | Order အသစ်တွေဝင်၊ ပြေစာဝင်ရင် အနီရောင်၊ `confirmed` ✓ ခြစ်ရင် ဝယ်သူဆီ popup |
| Reservations | ကြိုတင်မှာယူမှုများ |

> ဓာတ်ပုံ၊ မီနူး၊ ဈေးနှုန်း၊ လိပ်စာ၊ ဖုန်း၊ ဘဏ်အကောင့် အားလုံး နမူနာသာ ဖြစ်ပါတယ်။ ဆိုင်တစ်ဆိုင်အတွက် သုံးရင် အစစ်တွေနဲ့ အစားထိုးပါ။
