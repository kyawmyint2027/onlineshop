
/* ===== Settings =====
   Google Sheet ချိတ်ရန် Apps Script Web App URL ကို ဒီမှာထည့်ပါ။
   ဗလာထားရင် Demo mode (Sheet မပါဘဲ နမူနာအတိုင်း အလုပ်လုပ်) ဖြစ်ပါမယ်။ */
const API_URL = "https://script.google.com/macros/s/AKfycbxUaufwEHRJ6092MTCMul1U1yZgi0LMZsw2ZR_a_D5DUavJP2PiY2iepFnka7Ah2FLL/exec";
const CURRENCY = "₩";

const T={
my:{navGoods:"ကုန်ခြောက်ဆိုင်",navFashion:"အဝတ်အစားဆိုင်",navAbout:"ဆိုင်အကြောင်း",navMenu:"မီနူး",navGallery:"ဓာတ်ပုံများ",navReserve:"ကြိုတင်မှာရန်",navVisit:"ဆက်သွယ်ရန်",reserve:"စားပွဲကြိုတင်မှာရန်",
heroEyebrow:"Authentic Myanmar Kitchen",heroTitle:"မြန်မာ့အရသာ<br>ရွှေရောင်ပွဲတော်",heroSub:"ရန်ကုန် <i>|</i> မန္တလေး <i>|</i> ရှမ်း <i>|</i> ရခိုင် <i>|</i> မွန် <i>|</i> ကချင်",viewMenu:"မီနူးကြည့်ရန်",
journeyEyebrow:"ကျွန်ုပ်တို့၏ ခရီး",journeyTitle:"ပြည်နယ်တိုင်းရဲ့ အရသာ စားပွဲတစ်ခုတည်းမှာ",journeyDesc:"ပင်လယ်တွေ ခြားပြီး ဝေးနေရပေမယ့် အမေ့မီးဖိုချောင်က ရနံ့၊ လက်ဖက်ရည်ဆိုင်က ရယ်သံ၊ မိုးရွာတဲ့ ညနေခင်းမှာ ပူပူနွေးနွေး မုန့်ဟင်းခါး တစ်ပွဲ — ဒါတွေကို ဘယ်တော့မှ မမေ့နိုင်ကြပါဘူး။ ရွှေမြန်မာမှာ ရန်ကုန်လမ်းဘေးက အရသာကနေ ရှမ်းတောင်တန်းက ရိုးရာဟင်းလျာအထိ အမေ့လက်ရာအတိုင်း နေ့စဉ် ချက်ပြုတ်ပေးနေပါတယ်။ တစ်ခါ လာစားဖူးရင် အိမ်ပြန်ရောက်သလို ခံစားရပြီး နောက်တစ်ခေါက် ပြန်လာချင်စိတ် ဖြစ်စေမယ့် နေရာလေးပါ။ လာခဲ့ပါ — သင့်အတွက် ထိုင်ခုံတစ်ခုံ အမြဲ ချန်ထားပါတယ်။",
stat1:"ရိုးရာဟင်းလျာ",stat2:"ဒေသအရသာ",stat3:"နေ့စဉ် လတ်ဆတ်",
badge1:"Since 2026",badge1s:"အိမ်လုပ်ချက်နည်း",badge2:"80",badge2s:"ထိုင်ခုံ",
foodEyebrow:"ကျွန်ုပ်တို့၏ အစားအစာ",foodTitle:"အမေ့မီးဖိုချောင်က အရသာ",foodDesc:"မုန့်ဟင်းခါးရဲ့ ငါးဟင်းရည်ကို မနက်စောစောကတည်းက ဖြည်းဖြည်းချင်း ကျိုချက်ပါတယ်။ လက်ဖက်ကို ရှမ်းပြည်ကနေ တိုက်ရိုက်ယူပါတယ်။ ဟင်းပွဲတိုင်းကို လတ်ဆတ်တဲ့ ပါဝင်ပစ္စည်းနဲ့ ရိုးရာချက်နည်းအတိုင်း လေးစားစွာ ချက်ပြုတ်ပါတယ်။ ဗိုက်ဆာဆာနဲ့ လာခဲ့ပါ၊ ပြုံးပြုံးလေး ပြန်သွားပါ။",
spaceEyebrow:"ဆိုင်ရဲ့ အငွေ့အသက်",spaceTitle:"နွေးထွေးတဲ့ ညနေခင်းများ",spaceDesc:"မိသားစုစားပွဲ၊ သူငယ်ချင်းဆုံပွဲ၊ ရုံးပွဲ၊ မွေးနေ့ပွဲ အားလုံးအတွက် နေရာရှိပါတယ်။ အလင်းရောင်နွေးနွေး၊ မြန်မာ့ဂီတသံ သဲ့သဲ့နဲ့ အိမ်မှာလို စိတ်အေးလက်အေး စားသောက်နိုင်ပါတယ်။",
sigEyebrow:"Signature",sigTitle:"အကြိုက်ဆုံး ဟင်းလျာများ",
menuEyebrow:"Our Menu",menuTitle:"မီနူး",menuDesc:"ကြိုက်တဲ့ဟင်းပွဲကို ရွေးပြီး ခုံနံပါတ်နဲ့ တိုက်ရိုက် မှာလို့ရပါတယ်။",
liveOn:"Google Sheet နဲ့ တိုက်ရိုက်ချိတ်ထားသည်",liveOff:"Demo mode — နမူနာ မီနူး",
cat_all:"အားလုံး",cat_starter:"အစာစား",cat_noodle:"ခေါက်ဆွဲ",cat_main:"ဟင်းလျာ",cat_drink:"အချိုရည်",
add:"+ ထည့်မည်",soldOut:"ကုန်သွားပါပြီ",left:"ကျန် {n} ပွဲ",
demoNote:"Demo Website ဖြစ်ပါသည်။ ဓာတ်ပုံ၊ မီနူး၊ ဈေးနှုန်းများသည် နမူနာသာဖြစ်ပြီး ဆိုင်၏ အချက်အလက်အစစ်ဖြင့် Google Sheet မှ အစားထိုးနိုင်ပါသည်။",
quote:"အစားအစာဆိုတာ အိမ်ကို ပြန်သတိရစေတဲ့ အလွယ်ဆုံးလမ်းပါ။",quoteBy:"— ရွှေမြန်မာ မီးဖိုချောင်",
galEyebrow:"Gallery",galTitle:"အရသာနဲ့ အမှတ်တရများ",
tileMenu:"မီနူး",tileReserve:"ကြိုတင်မှာယူရန်",tileOrder:"Order မှာရန်",
resEyebrow:"Reservation",resTitle:"စားပွဲ ကြိုတင်မှာယူပါ",resDesc:"အထူးပွဲများ၊ လူအများအပြားအတွက် ကြိုတင်မှာထားရင် အကောင်းဆုံး နေရာကို ပြင်ဆင်ထားပေးပါမယ်။",resHours:"နေ့စဉ် 11:30 – 22:00",
fName:"အမည်",fPhone:"ဖုန်း",fDate:"ရက်စွဲ",fTime:"အချိန်",fGuests:"လူဦးရေ",fNote:"မှတ်ချက်",fSubmit:"ကြိုတင်မှာမည်",resOk:"ကျေးဇူးတင်ပါတယ် {name}! {date} {time} မှာ {g} ယောက်အတွက် ကြိုတင်မှာယူမှု လက်ခံရရှိပါပြီ။ မကြာမီ ဖုန်းဆက် အတည်ပြုပေးပါမယ်။",
faqTitle:"မေးလေ့ရှိသော မေးခွန်းများ",q1:"ဆိုင်က ဘယ်မှာရှိလဲ?",a1:"[ဆိုင်လိပ်စာ ထည့်ရန်] — အောက်ဆုံးက \"လမ်းညွှန်\" ကိုနှိပ်ပြီး မြေပုံကြည့်နိုင်ပါတယ်။",q2:"ဆိုင်ထဲမှာ ဖုန်းနဲ့ မှာလို့ရလား?",a2:"ရပါတယ်။ မီနူးမှာ ဟင်းပွဲရွေး၊ ခုံနံပါတ်ရွေးပြီး မှာလိုက်ရုံပါပဲ။ မီးဖိုချောင်ကို တိုက်ရိုက်ရောက်ပါတယ်။",q3:"ငွေဘယ်လိုချေရမလဲ?",a3:"KBZPay၊ WavePay၊ ဘဏ်လွှဲ သို့မဟုတ် ငွေသား။ လွှဲပြီးရင် ပြေစာပုံကို website ကနေ တိုက်ရိုက်ပို့လို့ရပါတယ်။",q4:"ပါဆယ် ရလား?",a4:"ရပါတယ်။ ဖုန်းဆက်ပြီး ကြိုမှာထားနိုင်ပါတယ်။",
locTitle:"တည်နေရာ",address:"ရွှေမြန်မာ, [ဆိုင်လိပ်စာ ထည့်ရန်]",directions:"လမ်းညွှန်",followTitle:"Follow Us",hoursTitle:"ဖွင့်ချိန်",lunch:"နေ့လယ်စာ · နေ့စဉ်",dinner1:"ညစာ · တနင်္ဂနွေ–ကြာသပတေး",dinner2:"ညစာ · သောကြာ–စနေ",footerText:"မြန်မာ့ရိုးရာအရသာကို မျှဝေခြင်း",callUs:"ဖုန်းဆက်ရန်",
myOrder:"ကျွန်ုပ်၏ Order",orderEyebrow:"Table Order",total:"စုစုပေါင်း",tableNo:"ခုံနံပါတ် (ဆိုင်ထဲမှာ ရှိရင် ရွေးပါ၊ မရွေးလည်း ရပါတယ်)",sendOrder:"Order တင်မည်",empty:"Order ထဲမှာ ဘာမှမရှိသေးပါ။",
errTable:"ခုံနံပါတ် ရွေးပေးပါ။",errEmpty:"ဟင်းပွဲ အရင်ရွေးပေးပါ။",errSold:"\"{name}\" ကုန်သွားပါပြီ။ ဖယ်ပြီး ပြန်မှာပေးပါ။",errNet:"ပို့လို့မရပါ။ ထပ်ကြိုးစားပါ။",sending:"ပို့နေသည်...",
orderOk:"✓ Order {id} ({t}) မီးဖိုချောင်ကို ရောက်ပါပြီ။",rTable:"ကြိုတင်ယူမည့် ခုံနံပါတ် (ခုံ ၂-၃ ခုံ ရွေးလို့ရ)",rPicked:"ရွေးထားသောခုံ: {l}",rMine:"သင်ယူထားသောခုံ",rMyBooking:"သင့် Booking {id} · {d} · ခုံ: {l}",rEdit:"✎ ပြင်ဆင်မည် / ခုံထပ်ယူမည်",rEditTip:"လူများလို့ ခုံထပ်လိုရင် လွတ်နေတဲ့ ခုံကို ရွေးပြီး သိမ်းပါ။",rSave:"ခုံထပ်ယူမည်",rCancel:"မလုပ်တော့ပါ",rPickOne:"ခုံ အနည်းဆုံး တစ်ခုံ ရွေးပါ။",rTaken:"ရွေးထားသောခုံကို တခြားသူ ယူသွားပါပြီ။ တခြားခုံ ရွေးပါ။",rAdded:"✓ ခုံ {l} ကို ထပ်ယူပြီးပါပြီ။",rTableAny:"ဆိုင်က ရွေးပေးပါ",noTableName:"ခုံမရွေး",
payEyebrow:"ငွေပေးချေရန်",payDesc:"အောက်ပါအကောင့်သို့ ငွေလွှဲပြီး ပြေစာ (screenshot) ကို ပို့ပေးပါ။",bank:"KBZ Bank",accName:"အကောင့်အမည်",chooseSlip:"📎 ငွေလွှဲပြေစာပုံ ရွေးရန်",sendSlip:"ပြေစာ ပို့မည်",
slipNeed:"ပြေစာပုံ အရင်ရွေးပါ။",slipSent:"ပြေစာ ပို့ပြီးပါပြီ။ ဆိုင်က စစ်ဆေးနေပါသည်...",
ex1T:"မူရင်းအရသာ",ex1D:"ဒေသအသီးသီးက မိသားစုချက်နည်းတွေကို နေ့စဉ် လတ်လတ်ဆတ်ဆတ် ချက်ပြုတ်ပါတယ်။",ex2T:"ဖုန်းနဲ့ မှာယူ",ex2D:"ခုံနံပါတ်ရွေးပြီး ဖုန်းကနေ တိုက်ရိုက်မှာ၊ ငွေလွှဲပြေစာပို့ရုံပါပဲ။",ex3T:"ပွဲတော်နှင့် အစည်းအဝေး",ex3D:"မွေးနေ့၊ မိသားစုစားပွဲ၊ ကုမ္ပဏီပွဲတွေအတွက် နေရာ သီးသန့် စီစဉ်ပေးပါတယ်။",
pb1E:"Our Food",pb1T:"အရသာ <em>ခရီးစဉ်</em>",pb1D:"မုန့်ဟင်းခါး တစ်ပွဲကနေ ရှမ်းခေါက်ဆွဲအထိ — မြန်မာပြည်ရဲ့ ဒေသစုံ အရသာတွေကို စားပွဲတစ်ခုတည်းမှာ။",
pb2E:"Tea & Evenings",pb2T:"လက်ဖက်ရည် <em>တစ်ခွက်</em>",pb2D:"ညနေခင်း စကားဝိုင်းအတွက် ချိုဆိမ့်တဲ့ လက်ဖက်ရည်နဲ့ အဆာပြေ။ ခုံကနေ တိုက်ရိုက် မှာလိုက်ပါ။",
freeTables:"(ခုံလွတ် {n} / {t})",freeToday:"ယခု ခုံလွတ် {n} / {t}",noTable:"ယခု ခုံလွတ် မရှိပါ",notice:"",gc1:"ကျောင်းဆင်းချိန် သူငယ်ချင်းတွေနဲ့ ဝိုင်းစားခဲ့တဲ့ ခေါက်ဆွဲသုပ် တစ်ပွဲ — ကြက်သွန်ဖြူကြော် ရနံ့လေးက အဲဒီနေ့တွေကို ပြန်ခေါ်လာပေးတယ်။",gc2:"သင်္ကြန် ရေကစားပြီး ပြန်လာတော့ အမေ ပြင်ထားပေးတဲ့ ကျောက်ကျော အေးအေးလေး — ငှက်ပျောရွက်ပေါ်က အချိုလေးတွေထဲမှာ နွေရာသီ တစ်ခုလုံး ရှိနေတယ်။",gc3:"နေပူပူ နေ့လယ်ခင်း လမ်းထိပ်က မုန့်လက်ဆောင်းသည်ရဲ့ ခေါ်သံ — အုန်းနို့နဲ့ ထန်းလျက်ရည် အေးအေးလေးက ငယ်ဘဝကို ပြန်ပေးတယ်။",gc4:"မိုးရွာတဲ့ ညနေ ဗန်းထဲက ပူပူနွေးနွေး အကြော်စုံနဲ့ ရေနွေးကြမ်း တစ်ခွက် — အဲဒီ စကားဝိုင်းတွေ ဘယ်တော့မှ မပြီးချင်ခဲ့ဘူး။",gc5:"ကောက်ညှင်း၊ သာကူ၊ ပေါင်မုန့်တစ်ချပ်နဲ့ အုန်းနို့ အေးအေး — အဖွား ဈေးကအပြန် ဝယ်လာပေးတတ်တဲ့ အရသာလေးပါ။",gc6:"ထမင်းပူပူနဲ့ ဝက်သားနီ တစ်ပွဲ၊ သခွားသီးချပ်လေးနဲ့ — မိသားစု ညစာဝိုင်းမှာ လက်ဆုံစားခဲ့တဲ့ အရသာကို ဒီမှာ ပြန်တွေ့နိုင်ပါတယ်။",okTitle:"လက်ခံရရှိပါပြီ",okText:"Order {id} အတွက် ငွေလွှဲမှုကို ဆိုင်က အတည်ပြုပြီးပါပြီ။ ကျေးဇူးတင်ပါတယ်! 🙏"},

en:{navGoods:"Grocery",navFashion:"Fashion",navAbout:"About",navMenu:"Menu",navGallery:"Gallery",navReserve:"Reservations",navVisit:"Contact",reserve:"Reservations",
heroEyebrow:"Authentic Myanmar Kitchen",heroTitle:"The Golden Feast<br>of Myanmar",heroSub:"Yangon <i>|</i> Mandalay <i>|</i> Shan <i>|</i> Rakhine <i>|</i> Mon <i>|</i> Kachin",viewMenu:"View Menu",
journeyEyebrow:"Our Journey",journeyTitle:"Every region of Myanmar, at one table",journeyDesc:"Oceans away, some things are never forgotten: the smell of Mother's kitchen, laughter spilling out of a tea shop, a steaming bowl of mohinga on a rainy evening. At Shwe Myanmar we cook every day the way Mother did — from the street flavours of Yangon to the hill-country dishes of Shan State. Come once and it feels like coming home; leave, and you will already be planning your way back. Come in — there is always a seat saved for you.",
stat1:"Traditional dishes",stat2:"Regional cuisines",stat3:"Fresh every day",
badge1:"Since 2026",badge1s:"Home-style recipes",badge2:"80",badge2s:"Seats",
foodEyebrow:"Our Food",foodTitle:"Flavours from mother’s kitchen",foodDesc:"Our mohinga broth simmers slowly from early morning. Our tea leaves come straight from Shan State. Every plate is cooked with fresh ingredients and deep respect for tradition. Come hungry, leave happy.",
spaceEyebrow:"The Space",spaceTitle:"Warm evenings together",spaceDesc:"Family dinners, catch-ups with friends, team gatherings and birthdays — there is room for all. Soft warm light and gentle Myanmar music make it feel like home.",
sigEyebrow:"Signature",sigTitle:"Guest Favourites",
menuEyebrow:"Our Menu",menuTitle:"Menu",menuDesc:"Pick your dishes and order straight to the kitchen with your table number.",
liveOn:"Live from Google Sheet",liveOff:"Demo mode — sample menu",
cat_all:"All",cat_starter:"Starters",cat_noodle:"Noodles",cat_main:"Mains",cat_drink:"Drinks",
add:"+ Add",soldOut:"Sold out",left:"{n} left",
demoNote:"This is a demo website. Photos, menu and prices are samples and can be replaced with the restaurant’s real data from Google Sheet.",
quote:"Food is the shortest way back home.",quoteBy:"— The Shwe Myanmar Kitchen",
galEyebrow:"Gallery",galTitle:"Flavours & Memories",
tileMenu:"Menu",tileReserve:"Reservation",tileOrder:"Order Now",
resEyebrow:"Reservation",resTitle:"Book a Table",resDesc:"Planning something special or coming with a group? Book ahead and we will prepare the best seats for you.",resHours:"Daily 11:30 – 22:00",
fName:"Name",fPhone:"Phone",fDate:"Date",fTime:"Time",fGuests:"Guests",fNote:"Note",fSubmit:"Book Now",resOk:"Thank you, {name}! Your booking for {g} on {date} at {time} has been received. We will call to confirm shortly.",
faqTitle:"Frequently Asked Questions",q1:"Where are you located?",a1:"[Add address] — tap \"Get Directions\" below to open the map.",q2:"Can I order from my phone at the table?",a2:"Yes. Choose dishes from the menu, pick your table number and send — it goes straight to the kitchen.",q3:"How can I pay?",a3:"KBZPay, WavePay, bank transfer or cash. After transferring, you can send the receipt right from the website.",q4:"Do you offer takeaway?",a4:"Yes. Call ahead to place your order.",
locTitle:"Location",address:"Shwe Myanmar, [Add address]",directions:"Get Directions",followTitle:"Follow Us",hoursTitle:"Opening Hours",lunch:"Lunch · Daily",dinner1:"Dinner · Sun–Thu",dinner2:"Dinner · Fri–Sat",footerText:"Sharing the flavours of Myanmar",callUs:"Call Us",
myOrder:"My Order",orderEyebrow:"Table Order",total:"Total",tableNo:"Table number (optional — pick it if you are in the restaurant)",sendOrder:"Place Order",empty:"Your order is empty.",
errTable:"Please choose a table number.",errEmpty:"Please add a dish first.",errSold:"\"{name}\" just sold out. Please remove it and try again.",errNet:"Could not send. Please try again.",sending:"Sending...",
orderOk:"✓ Order {id} ({t}) has reached the kitchen.",rTable:"Tables to book (you can pick 2–3)",rPicked:"Selected: {l}",rMine:"Your table",rMyBooking:"Your booking {id} · {d} · tables: {l}",rEdit:"✎ Edit / add tables",rEditTip:"Need more seats? Pick free tables and save.",rSave:"Add tables",rCancel:"Cancel",rPickOne:"Please pick at least one table.",rTaken:"That table was just taken. Please choose another.",rAdded:"✓ Table {l} added to your booking.",rTableAny:"Any table",noTableName:"no table",
payEyebrow:"Payment",payDesc:"Transfer to the account below and send us the receipt screenshot.",bank:"KBZ Bank",accName:"Account name",chooseSlip:"📎 Choose receipt image",sendSlip:"Send Receipt",
slipNeed:"Please choose a receipt image first.",slipSent:"Receipt sent. The restaurant is checking...",
ex1T:"Authentic Flavour",ex1D:"Family recipes from every region, cooked fresh every single day.",ex2T:"Order by Phone",ex2D:"Pick your table, order from your phone and simply send the transfer receipt.",ex3T:"Events & Gatherings",ex3D:"Birthdays, family feasts and company dinners — we set the space for you.",
pb1E:"Our Food",pb1T:"A Journey of <em>Flavour</em>",pb1D:"From a bowl of mohinga to Shan noodles — every region of Myanmar, served at one table.",
pb2E:"Tea & Evenings",pb2T:"One More <em>Cup</em>",pb2D:"Sweet, creamy Burmese milk tea and snacks for long evening conversations. Order straight from your table.",
freeTables:"({n} of {t} free)",freeToday:"Tables free now: {n} / {t}",noTable:"No tables free right now",notice:"",gc1:"A plate of curry noodles shared with friends after school — the smell of fried garlic brings those days right back.",gc2:"Cool layered jelly Mother had waiting after a Thingyan water fight — a whole summer in sweet squares on a banana leaf.",gc3:"The street vendor's call on a scorching afternoon — cold coconut milk and palm sugar that give you back your childhood.",gc4:"Hot fritters in a bamboo tray and a cup of green tea on a rainy evening — conversations we never wanted to end.",gc5:"Sticky rice, sago, a slice of bread and cold coconut milk — the treat Grandma always brought home from the market.",gc6:"Pork curry with steaming rice and cucumber slices — the taste of family dinners, waiting for you here again.",okTitle:"Payment Received",okText:"The restaurant has confirmed your payment for order {id}. Thank you! 🙏"},

ko:{navGoods:"식료품점",navFashion:"패션",navAbout:"소개",navMenu:"메뉴",navGallery:"갤러리",navReserve:"예약",navVisit:"문의",reserve:"예약하기",
heroEyebrow:"Authentic Myanmar Kitchen",heroTitle:"미얀마의<br>황금빛 만찬",heroSub:"양곤 <i>|</i> 만달레이 <i>|</i> 샨 <i>|</i> 라카인 <i>|</i> 몬 <i>|</i> 카친",viewMenu:"메뉴 보기",
journeyEyebrow:"우리의 여정",journeyTitle:"미얀마 모든 지역의 맛을 한 테이블에",journeyDesc:"바다 건너 멀리 있어도 잊히지 않는 것들이 있습니다. 어머니 부엌의 냄새, 찻집에서 흘러나오던 웃음소리, 비 내리는 저녁의 따끈한 모힝가 한 그릇. 쉐 미얀마는 양곤 골목의 맛부터 샨 고원의 전통 요리까지, 어머니의 손맛 그대로 매일 정성껏 요리합니다. 한 번 오시면 집에 온 듯하고, 돌아가는 길엔 벌써 다시 올 날을 떠올리게 될 거예요. 어서 오세요 — 당신을 위한 자리는 언제나 비워 두었습니다.",
stat1:"전통 요리",stat2:"지역 요리",stat3:"매일 신선하게",
badge1:"Since 2026",badge1s:"집밥 레시피",badge2:"80",badge2s:"좌석",
foodEyebrow:"우리의 음식",foodTitle:"어머니 부엌의 맛",foodDesc:"모힝가 육수는 이른 아침부터 천천히 끓입니다. 찻잎은 샨 주에서 직접 가져옵니다. 모든 요리를 신선한 재료와 전통에 대한 존중으로 만듭니다. 배고프게 오셔서 행복하게 돌아가세요.",
spaceEyebrow:"공간",spaceTitle:"따뜻한 저녁 시간",spaceDesc:"가족 식사, 친구 모임, 회식, 생일 파티 모두 환영합니다. 따뜻한 조명과 잔잔한 미얀마 음악 속에서 집처럼 편안하게 즐기세요.",
sigEyebrow:"Signature",sigTitle:"추천 메뉴",
menuEyebrow:"Our Menu",menuTitle:"메뉴",menuDesc:"원하는 요리를 고르고 테이블 번호로 주방에 바로 주문하세요.",
liveOn:"Google Sheet 실시간 연동",liveOff:"데모 모드 — 샘플 메뉴",
cat_all:"전체",cat_starter:"애피타이저",cat_noodle:"국수",cat_main:"메인",cat_drink:"음료",
add:"+ 담기",soldOut:"품절",left:"{n}개 남음",
demoNote:"데모 웹사이트입니다. 사진, 메뉴, 가격은 샘플이며 Google Sheet에서 실제 정보로 바꿀 수 있습니다.",
quote:"음식은 고향으로 돌아가는 가장 빠른 길입니다.",quoteBy:"— 쉐 미얀마 주방",
galEyebrow:"Gallery",galTitle:"맛과 추억",
tileMenu:"메뉴",tileReserve:"예약",tileOrder:"주문하기",
resEyebrow:"Reservation",resTitle:"테이블 예약",resDesc:"특별한 날이나 단체 방문이라면 미리 예약해 주세요. 가장 좋은 자리를 준비해 드립니다.",resHours:"매일 11:30 – 22:00",
fName:"이름",fPhone:"전화번호",fDate:"날짜",fTime:"시간",fGuests:"인원",fNote:"요청사항",fSubmit:"예약하기",resOk:"감사합니다, {name}님! {date} {time}, {g}명 예약이 접수되었습니다. 곧 전화로 확인해 드리겠습니다.",
faqTitle:"자주 묻는 질문",q1:"위치가 어디인가요?",a1:"[주소 입력] — 아래 \"길찾기\"를 눌러 지도를 확인하세요.",q2:"테이블에서 휴대폰으로 주문할 수 있나요?",a2:"네. 메뉴에서 요리를 고르고 테이블 번호를 선택해 보내면 주방으로 바로 전달됩니다.",q3:"결제는 어떻게 하나요?",a3:"KBZPay, WavePay, 계좌이체 또는 현금. 이체 후 웹사이트에서 영수증을 바로 보낼 수 있습니다.",q4:"포장 주문이 되나요?",a4:"네. 미리 전화로 주문해 주세요.",
locTitle:"위치",address:"쉐 미얀마, [주소 입력]",directions:"길찾기",followTitle:"Follow Us",hoursTitle:"영업시간",lunch:"점심 · 매일",dinner1:"저녁 · 일–목",dinner2:"저녁 · 금–토",footerText:"미얀마 전통의 맛을 나눕니다",callUs:"전화 문의",
myOrder:"내 주문",orderEyebrow:"Table Order",total:"합계",tableNo:"테이블 번호 (선택 사항 — 매장 안이라면 선택하세요)",sendOrder:"주문하기",empty:"주문 내역이 없습니다.",
errTable:"테이블 번호를 선택해 주세요.",errEmpty:"먼저 요리를 담아 주세요.",errSold:"\"{name}\" 품절되었습니다. 빼고 다시 주문해 주세요.",errNet:"전송 실패. 다시 시도해 주세요.",sending:"전송 중...",
orderOk:"✓ 주문 {id} ({t})이 주방에 전달되었습니다.",rTable:"예약할 테이블 (2–3개 선택 가능)",rPicked:"선택: {l}",rMine:"내 테이블",rMyBooking:"내 예약 {id} · {d} · 테이블: {l}",rEdit:"✎ 수정 / 테이블 추가",rEditTip:"자리가 더 필요하면 빈 테이블을 골라 저장하세요.",rSave:"테이블 추가",rCancel:"취소",rPickOne:"테이블을 하나 이상 선택해 주세요.",rTaken:"방금 다른 손님이 예약했습니다. 다른 테이블을 골라 주세요.",rAdded:"✓ 테이블 {l} 추가 완료.",rTableAny:"매장에서 지정",noTableName:"테이블 미지정",
payEyebrow:"결제",payDesc:"아래 계좌로 이체 후 영수증 캡처를 보내 주세요.",bank:"KBZ Bank",accName:"예금주",chooseSlip:"📎 영수증 이미지 선택",sendSlip:"영수증 보내기",
slipNeed:"영수증 이미지를 먼저 선택해 주세요.",slipSent:"영수증 전송 완료. 매장에서 확인 중입니다...",
ex1T:"정통의 맛",ex1D:"각 지역의 가정식 레시피를 매일 신선하게 조리합니다.",ex2T:"휴대폰 주문",ex2D:"테이블을 고르고 휴대폰으로 주문한 뒤 이체 영수증만 보내 주세요.",ex3T:"행사 · 모임",ex3D:"생일, 가족 모임, 회식을 위한 공간을 준비해 드립니다.",
pb1E:"Our Food",pb1T:"맛의 <em>여정</em>",pb1D:"모힝가 한 그릇부터 샨 누들까지 — 미얀마 각 지역의 맛을 한 테이블에서.",
pb2E:"Tea & Evenings",pb2T:"한 잔의 <em>여유</em>",pb2D:"달콤하고 부드러운 미얀마 밀크티와 간식. 테이블에서 바로 주문하세요.",
freeTables:"(빈 테이블 {n} / {t})",freeToday:"현재 빈 테이블 {n} / {t}",noTable:"현재 빈 테이블이 없습니다",notice:"",gc1:"방과 후 친구들과 나눠 먹던 커리 국수 한 접시 — 마늘 튀김 향이 그 시절을 다시 불러옵니다.",gc2:"띤잔 물축제를 마치고 돌아오면 어머니가 준비해 두던 시원한 층층 젤리 — 바나나잎 위 달콤함 속에 여름이 통째로 담겨 있어요.",gc3:"뜨거운 한낮, 골목 어귀 몬렛사웅 장수의 외침 — 시원한 코코넛 밀크와 야자 설탕이 어린 시절을 돌려줍니다.",gc4:"비 오는 저녁, 대나무 쟁반 위 따끈한 튀김과 녹차 한 잔 — 끝나지 않기를 바랐던 이야기들.",gc5:"찹쌀, 사고, 빵 한 조각과 시원한 코코넛 밀크 — 할머니가 장에서 돌아오며 사 오시던 그 맛.",gc6:"갓 지은 밥과 돼지고기 커리, 오이 몇 조각 — 가족 저녁 식탁의 맛을 이곳에서 다시 만나세요.",okTitle:"입금 확인 완료",okText:"주문 {id}의 입금이 매장에서 확인되었습니다. 감사합니다! 🙏"}};

/* Demo menu (Google Sheet မချိတ်ရသေးရင် ဒါကိုသုံး) */
const LOCAL_IMG={"tea leaf salad":"img/teaLeafSalad-sm.webp","chicken curry":"img/chickencurry-sm.webp","shan noodles":"img/shannoodle-sm.webp","mixed fritters":"img/fritters-sm.webp","pork belly curry":"img/porkcurry-sm.webp","burmese milk tea":"img/milktea-sm.webp"};
function localImg(m){const k=((m.name&&m.name.en)||"").toLowerCase().trim();return LOCAL_IMG[k]||"";}
const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`;
let MENU=[
{id:"m1",cat:"noodle",sig:1,price:12000,stock:9,available:true,img:U("1455619452474-d2be8b1e70cd"),name:{my:"မုန့်ဟင်းခါး",en:"Mohinga",ko:"모힝가"},desc:{my:"ငါးဟင်းရည် ခေါက်ဆွဲ၊ ပဲကြော်၊ ဘဲဥ",en:"Fish broth rice noodles, fritters, egg",ko:"생선 육수 쌀국수, 튀김, 달걀"}},
{id:"m2",cat:"starter",sig:1,price:11000,stock:15,available:true,img:U("1512621776951-a57141f2eefd"),name:{my:"လက်ဖက်သုပ်",en:"Tea Leaf Salad",ko:"러펫 똑"},desc:{my:"ရှမ်းလက်ဖက်၊ ပဲကြော်စုံ၊ ခရမ်းချဉ်",en:"Shan tea leaves, crunchy beans, tomato",ko:"샨 찻잎, 바삭한 콩, 토마토"}},
{id:"m3",cat:"main",sig:1,price:16000,stock:6,available:true,img:U("1585937421612-70a008356fbe"),name:{my:"ကြက်သားဆီပြန်",en:"Chicken Curry",ko:"치킨 커리"},desc:{my:"မြန်မာ့ရိုးရာ ဆီပြန်ဟင်း၊ ထမင်းနှင့်",en:"Classic Burmese oil curry with rice",ko:"전통 미얀마식 커리와 밥"}},
{id:"m4",cat:"noodle",price:13000,stock:0,available:true,img:U("1576577445504-6af96477db52"),name:{my:"ရှမ်းခေါက်ဆွဲ",en:"Shan Noodles",ko:"샨 누들"},desc:{my:"ကြက်သား/ဝက်သား ခေါက်ဆွဲ၊ မုန်ညင်းချဉ်",en:"Rice noodles, minced meat, pickles",ko:"다진 고기 쌀국수, 피클"},tag:"Shan"},
{id:"m5",cat:"noodle",price:12000,stock:12,available:true,name:{my:"အုန်းနို့ခေါက်ဆွဲ",en:"Coconut Noodle Soup",ko:"코코넛 국수"},desc:{my:"အုန်းနို့ ကြက်ဟင်းရည်၊ ဘဲဥ",en:"Coconut chicken broth with egg",ko:"코코넛 치킨 국물과 달걀"}},
{id:"m6",cat:"starter",price:7000,stock:20,available:true,name:{my:"ပဲကြော်စုံ",en:"Mixed Fritters",ko:"모둠 튀김"},desc:{my:"ဘူးသီးကြော်၊ ပဲကြော်၊ ကြက်သွန်ကြော်",en:"Gourd, bean & onion fritters",ko:"박, 콩, 양파 튀김"}},
{id:"m7",cat:"starter",price:9000,stock:10,available:false,name:{my:"သရက်သီးသုပ်",en:"Green Mango Salad",ko:"그린 망고 샐러드"},desc:{my:"သရက်စိမ်း၊ ပုစွန်ခြောက်",en:"Green mango, dried shrimp",ko:"그린 망고, 건새우"}},
{id:"m8",cat:"main",price:18000,stock:5,available:true,name:{my:"ဝက်သားနီ",en:"Pork Belly Curry",ko:"돼지고기 커리"},desc:{my:"အနှစ်ကျ ဝက်သားဟင်း၊ ထမင်းနှင့်",en:"Slow-cooked pork belly with rice",ko:"오래 익힌 삼겹 커리와 밥"}},
{id:"m9",cat:"main",price:17000,stock:8,available:true,name:{my:"ငါးပေါင်း ရခိုင်စတိုင်",en:"Rakhine Steamed Fish",ko:"라카인식 생선찜"},desc:{my:"ငရုတ်သီးစပ်စပ်၊ သံပုရာ",en:"Spicy chilli and lime",ko:"매콤한 고추와 라임"},tag:"Rakhine"},
{id:"m10",cat:"drink",price:4500,stock:30,available:true,name:{my:"လက်ဖက်ရည်",en:"Burmese Milk Tea",ko:"미얀마 밀크티"},desc:{my:"ချိုဆိမ့် လက်ဖက်ရည်",en:"Sweet and creamy",ko:"달콤하고 부드러운"}},
{id:"m11",cat:"drink",price:5000,stock:20,available:true,name:{my:"ထန်းလျက် ဖာလူဒါ",en:"Palm Sugar Falooda",ko:"팔루다"},desc:{my:"ရေခဲမုန့်၊ ကျောက်ကျော",en:"Ice cream, jelly, palm sugar",ko:"아이스크림, 젤리, 팜슈가"}},
{id:"m12",cat:"drink",price:4000,stock:25,available:true,name:{my:"ရှောက်သီးဖျော်ရည်",en:"Lime Soda",ko:"라임 소다"},desc:{my:"အေးအေး လန်းလန်း",en:"Cold and refreshing",ko:"시원하고 상큼한"}}];
let TABLES=Array.from({length:12},(_,i)=>({no:i+1,open:![4,9].includes(i+1)}));

let lang="my",cat="all",cart={},table=null,orderId=null,poll=null,live=false;
/* missing elements return a harmless stand-in, so one script serves every page */
const NOOP=new Proxy(()=>{},{get:(o,k)=>k===Symbol.toPrimitive?()=>"":k==="then"?undefined:NOOP,set:()=>true,apply:()=>NOOP});
const $=s=>document.querySelector(s)||NOOP;
const PAGE=document.body.dataset.page||"home";
const t=(k,v={})=>(T[lang][k]||T.en[k]||"").replace(/\{(\w+)\}/g,(_,x)=>v[x]??"");
const money=n=>CURRENCY+Number(n).toLocaleString("en-US");
const isOut=m=>!m.available||(m.stock!==""&&m.stock!=null&&Number(m.stock)<=0);

function goPage(e,h,k){e.preventDefault();$("#mnav").classList.remove("open");$("#pgxL").textContent=t(k)||"";$("#pgx").classList.add("go");setTimeout(()=>location.href=h,650);return false}
function goFashion(e){return goPage(e,"fashion.html","navFashion")}
addEventListener("pageshow",()=>{const x=document.getElementById("pgx");if(x)x.classList.remove("go")});
function setLang(l){lang=l;document.documentElement.lang=l;$("#lang").value=l;localStorage.setItem("sm_lang",l);
 document.querySelectorAll("[data-i]").forEach(e=>{const v=T[l][e.dataset.i];if(v!=null)e.innerHTML=v});renderAll();}
$("#lang").addEventListener("change",e=>setLang(e.target.value));

/* ===== 3D menu book ===== */
const STORY={
"mohinga":{my:"မနက်စောစော မီးဖိုပေါ်က အိုးကြီးထဲမှာ ငါးနဲ့ ငှက်ပျောအူ၊ စပါးလင်၊ ချင်းတို့ကို နာရီပေါင်းများစွာ တည်ထားလို့ မွှေးကြိုင်တဲ့ ဟင်းရည်ပါ။ ပူပူနွေးနွေး ဟင်းရည်ကို မုန့်ဖတ်ပေါ် လောင်းချပြီး ပဲကြော်ကြွပ်ကြွပ်၊ ဘဲဥပြုတ်၊ နံနံပင်နဲ့ သံပုရာ ညှစ်လိုက်ရင် မြန်မာ့မနက်ခင်းရဲ့ အရသာ အပြည့်ပါပဲ။",en:"Our fish broth simmers for hours with banana stem, lemongrass and ginger until the whole kitchen smells like a Yangon morning. Ladled hot over silky rice noodles and finished with crisp fritters, boiled egg, coriander and a squeeze of lime.",ko:"생선, 바나나 줄기, 레몬그라스, 생강을 몇 시간 동안 끓여 낸 깊은 국물. 부드러운 쌀국수 위에 뜨겁게 붓고 바삭한 튀김, 삶은 달걀, 고수와 라임을 곁들입니다."},
"tea leaf salad":{my:"ရှမ်းတောင်တန်းက လက်ဖက်နုနုကို နှပ်ထားလို့ ခါးသက်သက် ချဉ်စိမ့်စိမ့် အရသာ ထွက်ပါတယ်။ ပဲကြော်၊ နှမ်း၊ မြေပဲ၊ ကြက်သွန်ဖြူကြော် ကြွပ်ကြွပ်၊ ခရမ်းချဉ်သီးနဲ့ ငရုတ်သီးစိမ်းကို ဆီမွှေးမွှေးနဲ့ နယ်လိုက်တော့ တစ်ဇွန်းစားတိုင်း ကြွပ်ရွ မွှေးကြိုင်ပါတယ်။",en:"Young Shan tea leaves, fermented until gently bitter and tangy, tossed with crunchy beans, sesame, peanuts, fried garlic, tomato and green chilli. Every spoonful is crisp, nutty and wonderfully addictive.",ko:"샨 고원의 어린 찻잎을 발효해 쌉싸름하고 상큼한 맛. 바삭한 콩, 참깨, 땅콩, 마늘 튀김, 토마토, 풋고추와 버무려 한 숟갈마다 고소하고 바삭합니다."},
"chicken curry":{my:"ကြက်သွန်နီ၊ ကြက်သွန်ဖြူ၊ ချင်းကို ဆီထဲမှာ ဖြည်းဖြည်း ဆီပြန်အောင် ချက်ထားလို့ ဟင်းနှစ်က ပျစ်ပျစ်၊ အရောင်က ရွှေဝါရောင်ပါ။ ကြက်သားက နူးနူးညံ့ညံ့ ဖြစ်ပြီး ထမင်းပူပူနဲ့ နယ်စားလိုက်ရင် အမေ့လက်ရာကို ပြန်သတိရစေပါတယ်။",en:"Onion, garlic and ginger cooked slowly until the oil separates into a deep golden gravy. The chicken turns meltingly tender — spoon it over hot rice and it tastes just like home.",ko:"양파, 마늘, 생강을 기름이 분리될 때까지 천천히 볶아 만든 진한 황금빛 커리. 부드러운 닭고기를 따끈한 밥에 비벼 드시면 집밥의 맛 그대로입니다."},
"shan noodles":{my:"ချောမွေ့တဲ့ ဆန်ခေါက်ဆွဲပေါ်မှာ ခရမ်းချဉ်သီးနဲ့ ချက်ထားတဲ့ ကြက်သားနုပ်နုပ် အနှစ်၊ မြေပဲလှော်၊ ကြက်သွန်ဖြူဆီ ဖြန့်ထားပါတယ်။ မုန်ညင်းချဉ်လေးနဲ့ တွဲစားရင် ချိုချို ချဉ်ချဉ် ငံငံ မွှေးမွှေး — ရှမ်းပြည်ရဲ့ အေးမြတဲ့ မနက်ခင်းလို လန်းဆန်းပါတယ်။",en:"Silky rice noodles topped with tomato-braised minced chicken, roasted peanuts and garlic oil, served with tangy mustard-green pickles. Sweet, savoury and fresh, like a cool morning in the Shan hills.",ko:"부드러운 쌀국수 위에 토마토로 조린 다진 닭고기, 볶은 땅콩, 마늘 기름. 새콤한 갓 피클과 함께 달콤하고 고소한 샨 지방의 아침 맛."},
"coconut noodle soup":{my:"အုန်းနို့ ဆိမ့်ဆိမ့်နဲ့ ကြက်သားဟင်းရည်ကို ပဲမှုန့်လေး ထည့်ပြီး ပျစ်ပျစ် ချက်ထားပါတယ်။ ခေါက်ဆွဲနူးနူး၊ ဘဲဥ၊ ကြက်သွန်နီ စိမ်းစိမ်း၊ ငရုတ်သီးမှုန့်နဲ့ သံပုရာ — တစ်ဇွန်းနဲ့တင် ကိုယ်ထဲ နွေးသွားပါမယ်။",en:"Creamy coconut and chicken broth, gently thickened with chickpea flour, over soft egg noodles with boiled egg, raw shallot, chilli and lime. One spoonful and you feel warm inside.",ko:"병아리콩 가루로 걸쭉하게 끓인 코코넛 치킨 국물에 부드러운 면, 달걀, 생양파, 고춧가루, 라임. 한 숟갈에 몸이 따뜻해집니다."},
"mixed fritters":{my:"ဘူးသီး၊ ပဲ၊ ကြက်သွန်နီကို ဆန်မှုန့် နှံ့ပြီး မှာတာနဲ့ ပူပူ ကြော်ပေးပါတယ်။ အပြင်က ရွှေရောင် ကြွပ်ကြွပ်၊ အတွင်းက နူးနူး — မန်ကျည်းချဉ်ရည် ငရုတ်သီးလေး တို့စားလိုက်ရင် မိုးရွာညနေတွေကို သတိရစေပါတယ်။",en:"Gourd, split pea and onion dipped in a light rice batter and fried to order — golden and shatteringly crisp outside, soft inside. Dip into our tamarind chilli sauce and think of rainy evenings.",ko:"박, 콩, 양파에 쌀 반죽을 입혀 주문 즉시 튀겨 냅니다. 겉은 황금빛으로 바삭, 속은 촉촉. 타마린드 칠리 소스에 찍어 드세요."},
"green mango salad":{my:"သရက်သီးစိမ်း ချဉ်ချဉ်ကို လှီးပြီး ပုစွန်ခြောက်မှုန့်၊ ကြက်သွန်ကြော်၊ ငါးငံပြာရည်နဲ့ နယ်ထားလို့ ချဉ်စပ်ငံ အရသာ ပြည့်စုံပါတယ်။",en:"Shredded sour green mango tossed with dried shrimp, crispy shallots and fish sauce — bright, tangy and refreshing.",ko:"새콤한 그린 망고에 건새우, 바삭한 샬롯, 액젓을 버무린 상큼한 샐러드."},
"pork belly curry":{my:"ဝက်သားသုံးထပ်သားကို ကြက်သွန်ဖြူ၊ ချင်း၊ ငရုတ်သီးခြောက်နဲ့ မီးအေးအေး နာရီကြာကြာ နှပ်ထားလို့ အဆီက ပါးစပ်ထဲ အရည်ပျော်သွားပါတယ်။ ဟင်းနှစ်က အနီရဲရဲ ချိုမွှေးမွှေး — ထမင်းတစ်ပန်းကန် မလောက်တော့ပါဘူး။",en:"Pork belly slow-braised for hours with garlic, ginger and dried chilli until it melts in your mouth. A glossy red, gently sweet gravy — one bowl of rice will not be enough.",ko:"삼겹살을 마늘, 생강, 건고추와 함께 몇 시간 동안 약불에 조려 입에서 녹는 식감. 윤기 나는 붉은 양념에 밥 한 공기로는 부족합니다."},
"rakhine steamed fish":{my:"ငါးလတ်လတ်ကို ငရုတ်သီး၊ ကြက်သွန်ဖြူ၊ သံပုရာ၊ နံနံပင်နဲ့ ရခိုင်စတိုင် ပေါင်းထားပါတယ်။ စပ်စပ် ချဉ်ချဉ် လန်းလန်း — ပင်လယ်လေ ရနံ့ကို ခံစားရပါမယ်။",en:"Fresh fish steamed Rakhine-style with chilli, garlic, lime and coriander — fiery, tangy and full of sea-breeze freshness.",ko:"신선한 생선을 고추, 마늘, 라임, 고수와 함께 라카인식으로 쪄 낸 매콤 새콤한 요리."},
"burmese milk tea":{my:"လက်ဖက်ခြောက် ပြင်းပြင်းကို ကြာကြာ ကျိုပြီး နို့ဆီ၊ နို့ဖတ်နဲ့ ပေါ့ကျ၊ ဆိမ့်ကျ၊ ချိုကျ — စိတ်ကြိုက် ဖျော်ပေးပါတယ်။ ရန်ကုန်လမ်းဘေး လက်ဖက်ရည်ဆိုင်က အရသာအတိုင်းပါ။",en:"Strong black tea brewed long and pulled with condensed and evaporated milk, made just how you like it — light, creamy or sweet. Exactly like a Yangon street-side tea shop.",ko:"진하게 우린 홍차에 연유와 무가당 연유를 섞어 취향대로 — 연하게, 진하게, 달게. 양곤 길거리 찻집의 맛 그대로."},
"palm sugar falooda":{my:"ထန်းလျက်ရည် မွှေးမွှေး၊ ကျောက်ကျော၊ နို့အေးနဲ့ ရေခဲမုန့်တစ်လုံး — အပူပြေ အချိုပွဲပါ။",en:"Fragrant palm sugar syrup, jelly, cold milk and a scoop of ice cream — the perfect sweet cool-down.",ko:"향긋한 팜슈가 시럽, 젤리, 차가운 우유와 아이스크림 한 스쿱."},
"lime soda":{my:"သံပုရာသီး လတ်လတ် ညှစ်ပြီး ဆိုဒါ အေးအေး၊ ဆားလေး နည်းနည်း — စပ်ပြီးနောက် လန်းဆန်းစေပါတယ်။",en:"Freshly squeezed lime, ice-cold soda and a pinch of salt — the best reset after something spicy.",ko:"갓 짠 라임, 차가운 소다, 소금 한 꼬집. 매운 음식 뒤에 딱입니다."}};
const BT={my:{viewBook:"📖 မီနူးစာအုပ်",viewList:"☰ စာရင်း",grp_all:"အားလုံး",grp_snack:"မုန့်နှင့်အသုပ်",grp_rice:"ထမင်းဟင်း",grp_drink:"အအေးနှင့်လက်ဖက်ရည်",pageOf:"စာမျက်နှာ <b>{a}</b> / {b}",best:"★ လူကြိုက်အများဆုံး",newT:"✦ အသစ်",ingr:"ပါဝင်ပစ္စည်း",addOrder:"+ ထည့်မည်",addedN:"✓ {n} ပွဲ ထည့်ပြီးပါပြီ",menuWord:"Menu",contents:"မာတိကာ",flipHint:"စာမျက်နှာလှန်ရန် ပွတ်ဆွဲပါ (သို့) မြှားကို နှိပ်ပါ →",maxed:"ကျန်တာအကုန် ထည့်ပြီးပါပြီ",turn:"လှန်ပါ",turnBack:"ပြန်လှန်"},
en:{viewBook:"📖 Menu Book",viewList:"☰ List",grp_all:"All",grp_snack:"Noodles & Salads",grp_rice:"Rice & Curries",grp_drink:"Tea & Drinks",pageOf:"Page <b>{a}</b> / {b}",best:"★ Best Seller",newT:"✦ New",ingr:"Ingredients",addOrder:"+ Add to Order",addedN:"✓ {n} added",menuWord:"Menu",contents:"Contents",flipHint:"Swipe or tap the arrows to turn the page →",maxed:"All remaining portions added",turn:"Flip",turnBack:"Back"},
ko:{viewBook:"📖 메뉴북",viewList:"☰ 목록",grp_all:"전체",grp_snack:"국수 & 샐러드",grp_rice:"밥 & 커리",grp_drink:"차 & 음료",pageOf:"<b>{a}</b> / {b} 페이지",best:"★ 베스트셀러",newT:"✦ NEW",ingr:"재료",addOrder:"+ 주문 담기",addedN:"✓ {n}개 담았습니다",menuWord:"Menu",contents:"목차",flipHint:"밀어서 또는 화살표로 페이지를 넘기세요 →",maxed:"남은 수량을 모두 담았습니다",turn:"넘기기",turnBack:"이전"}};
for(const l in BT)Object.assign(T[l],BT[l]);
const HT={"my": {"navFood": "အစားအသောက်ဆိုင်", "navHome": "ရွှေမြန်မာ", "navOrder": "ကြိုတင်မှာရန်", "hubEyebrow": "ကြိုဆိုပါတယ် — ဘယ်ဆိုင်ကို ဝင်ကြည့်မလဲ?", "hubFood": "🍜 အစားအသောက်ဆိုင်", "hubFashion": "✦ အဝတ်အစားဆိုင်", "shopsEyebrow": "Our Shops", "shopsTitle": "ကျွန်ုပ်တို့၏ ဆိုင်များ", "shopsDesc": "တစ်နေရာတည်းကနေ ဆိုင်နှစ်ဆိုင်လုံးကို ဝင်ကြည့်နိုင်ပါတယ်။", "shopFoodD": "မြန်မာ့ရိုးရာ ဟင်းလျာများ၊ 3D မီနူးစာအုပ်၊ အွန်လိုင်း Order နှင့် စားပွဲကြိုတင်မှာယူမှု", "shopFashD": "အမျိုးသား၊ အမျိုးသမီး ဖက်ရှင်အသစ်များ၊ အိမ်အရောက် ပို့ဆောင်ပေးပါသည်", "enter": "ဝင်ကြည့်ရန် →", "homeSub": "HOME"}, "en": {"navFood": "Food Store", "navHome": "Shwe Myanmar", "navOrder": "Pre-order", "hubEyebrow": "Welcome — which shop would you like to visit?", "hubFood": "🍜 Food Store", "hubFashion": "✦ Fashion Store", "shopsEyebrow": "Our Shops", "shopsTitle": "Our Shops", "shopsDesc": "Two shops, one home. Step into either one from here.", "shopFoodD": "Traditional Myanmar dishes, a 3D menu book, online ordering and table reservations", "shopFashD": "New men's and women's fashion, delivered to your door", "enter": "Enter →", "homeSub": "HOME"}, "ko": {"navFood": "레스토랑", "navHome": "쉐 미얀마", "navOrder": "미리 주문", "hubEyebrow": "환영합니다 — 어느 매장을 둘러보시겠어요?", "hubFood": "🍜 레스토랑", "hubFashion": "✦ 패션 스토어", "shopsEyebrow": "Our Shops", "shopsTitle": "우리 매장", "shopsDesc": "두 매장을 이곳에서 바로 둘러보세요.", "shopFoodD": "전통 미얀마 요리, 3D 메뉴북, 온라인 주문과 테이블 예약", "shopFashD": "남성·여성 신상 패션, 집까지 배송", "enter": "들어가기 →", "homeSub": "HOME"}};for(const l in HT)Object.assign(T[l],HT[l]);
let bp=0,flipping=false,bq={},viewMode=localStorage.getItem("sm_menuView")||"book";
const grpOf=c=>c==="noodle"||c==="starter"?"snack":c==="main"?"rice":c==="drink"?"drink":c;
const GORD=["snack","rice","drink"];
function groups(){return [...GORD.filter(g=>MENU.some(m=>grpOf(m.cat)===g)),...new Set(MENU.map(m=>grpOf(m.cat)).filter(g=>!GORD.includes(g)))];}
function bookItems(){return groups().flatMap(g=>MENU.filter(m=>grpOf(m.cat)===g));}
const isSingle=()=>innerWidth<900;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const gName=g=>t("grp_"+g)||t("cat_"+g)||g;
const nmOf=m=>(m.name&&(m.name[lang]||m.name.en))||"";
function storyOf(m){const k=((m.name&&m.name.en)||"").toLowerCase().trim();const s=(m.story&&(m.story[lang]||m.story.en))||(STORY[k]&&(STORY[k][lang]||STORY[k].en));return s||"";}
function bigImg(m){let s=m.img||localImg(m)||"";if(!s)return"";if(s.includes("-sm.webp"))return s.replace("-sm.webp",".webp");if(s.includes("images.unsplash.com"))return s.replace(/w=\d+/,"w=1400");return s;}
function stockLeft(m){return m.stock!==""&&m.stock!=null?Number(m.stock):null;}
function brandName(){const b=document.querySelector('.brand b');return b?b.textContent:"ရွှေမြန်မာ";}
function photoHTML(m){const src=bigImg(m),o=isOut(m);
 return `<div class="pgPhoto">${src?`<img src="${esc(src)}" alt="${esc(nmOf(m))}" loading="lazy" decoding="async">`:`<div class="plate"><div class="ring"><span>${esc(nmOf(m))}</span></div></div>`}${o?`<div class="sold">${t("soldOut")}</div>`:""}${src&&m.name&&m.name.en&&lang!=="en"?`<div class="cap">${esc(m.name.en)}</div>`:""}</div>`;}
function infoHTML(m,i,N){const o=isOut(m),s=stockLeft(m),q=bq[m.id]||1;const best=m.sig||/best/i.test(m.tag||""),nw=m.isNew||m.new||/new/i.test(m.tag||"");
 const reg=m.tag&&!/best|new/i.test(m.tag)?`<span class="btag reg">${esc(m.tag)}</span>`:"";const story=storyOf(m),d=m.desc&&(m.desc[lang]||m.desc.en);
 return `<div class="pgIn"><span class="cat">${esc(gName(grpOf(m.cat)))}</span><h3>${esc(nmOf(m))}</h3>${lang!=="en"&&m.name&&m.name.en?`<span class="en">${esc(m.name.en)}</span>`:""}
 <div class="btags">${best?`<span class="btag best">${t("best")}</span>`:""}${nw?`<span class="btag new">${t("newT")}</span>`:""}${reg}</div>
 ${story?`<p class="story">${esc(story)}</p>`:""}${d?`<div class="ingr"><b>${t("ingr")}</b>${esc(d)}</div>`:""}
 <div class="buy"><div><div class="bp">${money(m.price)}</div>${o?`<span class="bl out">${t("soldOut")}</span>`:s!=null?`<span class="bl${s<=5?" low":""}">● ${t("left",{n:s})}</span>`:""}</div>
 ${o?"":`<div class="bqty"><button onclick="bqChg('${m.id}',-1)" aria-label="-">−</button><span data-q="${m.id}">${q}</span><button onclick="bqChg('${m.id}',1)" aria-label="+">+</button></div>`}
 <button class="badd" data-add="${m.id}" ${o?"disabled":""} onclick="bookAdd('${m.id}')">${o?t("soldOut"):t("addOrder")}</button></div></div><div class="pno">— ${i+1} —</div>`;}
function coverHTML(){return `<div class="cover"><div class="em">❖</div><b>${esc(brandName())}</b><small>SHWE MYANMAR</small><div class="mn">${t("menuWord")}</div><div class="orn"><i>◆</i></div><div class="hint">${t("flipHint")}</div></div>`;}
function tocHTML(){const items=bookItems();let html=`<div class="pgIn toc"><h3>${t("contents")}</h3>`;
 groups().forEach(g=>{html+=`<div class="g">${esc(gName(g))}</div>`;items.forEach((m,i)=>{if(grpOf(m.cat)===g)html+=`<a class="${isOut(m)?"out":""}" onclick="flipTo(${i+1})">${esc(nmOf(m))}<i></i><em>${i+2}</em></a>`;});});
 return html+`</div>`;}
function pageL(i){const it=bookItems();return i===0?coverHTML():photoHTML(it[i-1]);}
function pageR(i){const it=bookItems();return i===0?tocHTML():infoHTML(it[i-1],i,it.length+1);}
function pageS(i){const it=bookItems();if(i===0)return `<div class="sp">${coverHTML()}${tocHTML()}</div>`;const m=it[i-1];return `<div class="sp"><div class="ph">${photoHTML(m)}</div>${infoHTML(m,i,it.length+1)}</div>`;}
function renderBook(){const el=$("#book");if(!el||flipping)return;const N=bookItems().length+1;bp=Math.max(0,Math.min(bp,N-1));const one=isSingle();
 el.classList.toggle("single",one);
 el.innerHTML=one?`<div class="spread"><div class="pg info">${pageS(bp)}</div></div>`:`<div class="spread"><div class="pg l">${pageL(bp)}</div><div class="pg r info">${pageR(bp)}</div></div>`;
 /* page-corner curl: visible "turn the page" button */
 const host=one?(el.querySelector(".sp .ph")||el.querySelector(".sp .cover")):el.querySelector(".pg.r");
 if(host&&bp<N-1)host.insertAdjacentHTML("beforeend",`<button type="button" class="curl" onclick="flipTo(bp+1)" aria-label="${t("turn")}"><i></i><b>${t("turn")}<span>➜</span></b></button>`);
 const left=one?host:el.querySelector(".pg.l");
 if(left&&bp>0){left.classList.add("hasBack");left.insertAdjacentHTML("beforeend",`<button type="button" class="curl p" onclick="flipTo(bp-1)" aria-label="${t("turnBack")}"><i></i><b>${t("turnBack")}<span>➜</span></b></button>`);}
 $("#bpn").innerHTML=t("pageOf",{a:bp+1,b:N});
 ["#bprev","#bprev2"].forEach(s=>$(s).disabled=bp<=0);["#bnext","#bnext2"].forEach(s=>$(s).disabled=bp>=N-1);
 const cur=bp?grpOf(bookItems()[bp-1].cat):"all";
 $("#btabs").innerHTML=["all",...groups()].map(g=>{const idx=g==="all"?0:bookItems().findIndex(m=>grpOf(m.cat)===g)+1;return `<button class="${g===cur?"on":""}" onclick="flipTo(${idx})">${esc(gName(g))}</button>`}).join("");}
function flipTo(b){const N=bookItems().length+1;if(flipping||b<0||b>=N||b===bp)return;const a=bp,fwd=b>a,el=$("#book"),one=isSingle();
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){bp=b;renderBook();return;}
 flipping=true;let st,lf,from,to;
 if(one){const h=el.offsetHeight;el.style.minHeight=h+"px";
  if(fwd){st=pageS(b);lf=`<div class="leaf full"><div class="pf info">${pageS(a)}</div><div class="pf b blank"></div></div>`;from=0;to=-180;}
  else{st=pageS(a);lf=`<div class="leaf full"><div class="pf info">${pageS(b)}</div><div class="pf b blank"></div></div>`;from=-180;to=0;}
  el.innerHTML=`<div class="spread"><div class="pg info">${st}</div></div>`+lf;}
 else if(fwd){el.innerHTML=`<div class="spread"><div class="pg l">${pageL(a)}</div><div class="pg r info">${pageR(b)}</div></div><div class="leaf r"><div class="pf info">${pageR(a)}</div><div class="pf b">${pageL(b)}</div></div>`;from=0;to=-180;}
 else{el.innerHTML=`<div class="spread"><div class="pg l">${pageL(b)}</div><div class="pg r info">${pageR(a)}</div></div><div class="leaf l"><div class="pf">${pageL(a)}</div><div class="pf b info">${pageR(b)}</div></div>`;from=0;to=180;}
 const leaf=el.querySelector(".leaf");leaf.style.transform=`rotateY(${from}deg)`;void leaf.offsetWidth;leaf.classList.add("go");leaf.style.transform=`rotateY(${to}deg)`;
 let done=false;const fin=()=>{if(done)return;done=true;flipping=false;bp=b;el.style.minHeight="";renderBook();
  if(one){const top=$("#bookArea").getBoundingClientRect().top;if(top<0)$("#btabs").scrollIntoView({behavior:"smooth",block:"start"});}};
 leaf.addEventListener("transitionend",fin,{once:true});setTimeout(fin,1100);}
function bqChg(id,d){const m=MENU.find(x=>x.id===id);if(!m)return;const s=stockLeft(m);let q=(bq[id]||1)+d;const room=s==null?99:Math.max(1,s-(cart[id]||0));q=Math.max(1,Math.min(q,room));bq[id]=q;document.querySelectorAll(`[data-q="${id}"]`).forEach(e=>e.textContent=q);}
function bookAdd(id){const m=MENU.find(x=>x.id===id);if(!m||isOut(m))return;const s=stockLeft(m),have=cart[id]||0;let q=bq[id]||1;if(s!=null)q=Math.min(q,s-have);
 const btns=document.querySelectorAll(`[data-add="${id}"]`);
 if(q<=0){btns.forEach(b=>{b.textContent=t("maxed");setTimeout(()=>b.textContent=t("addOrder"),1500)});return;}
 cart[id]=have+q;bq[id]=1;document.querySelectorAll(`[data-q="${id}"]`).forEach(e=>e.textContent=1);renderCart();
 btns.forEach(b=>{b.classList.add("bOk");b.textContent=t("addedN",{n:q});clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove("bOk");b.textContent=t("addOrder")},1500)});
 const cb=$("#cartbtn");cb.animate([{transform:"scale(1)"},{transform:"scale(1.15)"},{transform:"scale(1)"}],{duration:400});}
function setView(v){viewMode=v;localStorage.setItem("sm_menuView",v);$("#menu").classList.toggle("listMode",v==="list");document.querySelectorAll("#vtog button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));if(v==="book")renderBook();}
document.querySelectorAll("#vtog button").forEach(b=>b.onclick=()=>setView(b.dataset.v));
(()=>{const el=$("#book");let x0=null,y0=0;el.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 el.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)flipTo(bp+(dx<0?1:-1));},{passive:true});
 addEventListener("keydown",e=>{if($("#lb").classList.contains("open")||viewMode!=="book"||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const r=$("#bookArea").getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(e.key==="ArrowRight")flipTo(bp+1);if(e.key==="ArrowLeft")flipTo(bp-1);});
 if(el instanceof Element&&"IntersectionObserver" in window)new IntersectionObserver(([en])=>document.body.classList.toggle("inBook",en.isIntersecting),{rootMargin:"0px 0px -30% 0px"}).observe(el);
 let w=isSingle();addEventListener("resize",()=>{if(isSingle()!==w){w=isSingle();renderBook();}});})();
/* ===== customer memories & feedback =====
   Sheet ချိတ်ပြီးရင် API_URL (မီနူးနဲ့ အတူတူ) ကိုပဲ သုံးပါတယ်:
   GET  ?action=reviews            → {ok:true, reviews:[{name,rating,msg,time}]}
   POST {action:"review",name,rating,msg} → {ok:true}
   Sheet မချိတ်ရသေးရင် (သို့) ပို့မရရင် browser ရဲ့ localStorage ထဲ သိမ်းပြီး ချက်ချင်း ပြပါတယ်။ */
const MT={my:{navMem:"အမှတ်တရ",memEyebrow:"Memories & Feedback",memTitle:"အမှတ်တရစကားနှင့် အကြံပြုချက်များ",memDesc:"ဒီမှာ စားခဲ့တဲ့ ညနေလေးတွေ၊ သတိရမိတဲ့ အရသာလေးတွေ၊ ပိုကောင်းအောင် အကြံပြုချင်တာလေးတွေ — ရေးခဲ့ပေးပါ။ စာတစ်ကြောင်းချင်းစီကို ဆိုင်က လေးလေးစားစား ဖတ်ပါတယ်။",memFormTitle:"စာလေးတစ်စောင် ရေးခဲ့ပါ",mName:"အမည်",mRating:"အရသာနှင့် ဝန်ဆောင်မှု",mOptional:"(မဖြစ်မနေ မဟုတ်ပါ)",mMsg:"အမှတ်တရစကား / အရသာအပေါ် အကြံပြုချက်",mHint:"စာလုံးရေ",mCount:"{n} / 500 စာလုံး",mSubmit:"အမှတ်တရစကား ပေးပို့မည်",mSending:"ပို့နေပါတယ်...",mOk:"ကျေးဇူးအများကြီး တင်ပါတယ် {name} 🙏 သင့်စာလေးကို အပေါ်မှာ တင်ထားပါပြီ။",mErrName:"အမည် ရေးပေးပါ",mErrMsg:"စာလေး တစ်ကြောင်းလောက် ရေးပေးပါ",mWait:"ခဏနေမှ ထပ်ပို့ပေးပါ",mMore:"နောက်ထပ် ကြည့်ရန်",mMine:"သင့်စာ",mClear:"ဖျက်ရန်",mStar:"ကြယ် {n} ပွင့်"},
en:{navMem:"Memories",memEyebrow:"Memories & Feedback",memTitle:"Customer Memories & Feedback",memDesc:"An evening you spent here, a taste that took you home, an idea to make us better — leave it here. We read every single note.",memFormTitle:"Leave us a note",mName:"Name",mRating:"Taste & service",mOptional:"(optional)",mMsg:"Your memory / feedback on the food",mHint:"Characters",mCount:"{n} / 500 characters",mSubmit:"Send my note",mSending:"Sending...",mOk:"Thank you so much, {name} 🙏 Your note is now on the wall.",mErrName:"Please enter your name",mErrMsg:"Please write a short message",mWait:"Please wait a moment before sending again",mMore:"Show more",mMine:"Yours",mClear:"clear",mStar:"{n} stars"},
ko:{navMem:"추억",memEyebrow:"Memories & Feedback",memTitle:"고객님의 추억과 의견",memDesc:"이곳에서 보낸 저녁, 고향이 떠오른 맛, 더 나아지기 위한 의견을 남겨 주세요. 한 줄 한 줄 소중히 읽겠습니다.",memFormTitle:"한마디 남기기",mName:"이름",mRating:"맛과 서비스",mOptional:"(선택)",mMsg:"추억 / 맛에 대한 의견",mHint:"글자 수",mCount:"{n} / 500자",mSubmit:"보내기",mSending:"보내는 중...",mOk:"{name}님, 정말 감사합니다 🙏 남겨 주신 글이 게시되었습니다.",mErrName:"이름을 입력해 주세요",mErrMsg:"짧은 메시지를 남겨 주세요",mWait:"잠시 후 다시 보내 주세요",mMore:"더 보기",mMine:"내 글",mClear:"지우기",mStar:"별 {n}개"}};
for(const l in MT)Object.assign(T[l],MT[l]);
const SAMPLE_REVIEWS=[
 {name:"မသီတာ (ဆိုးလ်)",rating:5,time:"2026-12-10",msg:{my:"ကိုရီးယားရောက်တာ ၄ နှစ်ရှိပြီ။ ဒီက မုန့်ဟင်းခါး တစ်ဇွန်းသောက်လိုက်တာနဲ့ အမေ ချက်ပေးခဲ့တဲ့ မနက်ခင်းတွေကို ပြန်ရောက်သွားသလိုပဲ။ ပဲကြော်လေး ကြွပ်ကြွပ်နဲ့ ဟင်းရည်က တကယ် မွှေးတယ်။ ကျေးဇူးပါ ❤️",en:"Four years in Korea, and one spoonful of mohinga here took me straight back to my mother's kitchen. Crispy fritters, fragrant broth. Thank you ❤️",ko:"한국에 온 지 4년. 이곳 모힝가 한 숟갈에 어머니가 끓여 주시던 아침이 떠올랐어요. 바삭한 튀김과 향긋한 국물, 감사합니다 ❤️"}},
 {name:"ကိုဇော်မင်းထွန်း",rating:5,time:"2026-12-03",msg:{my:"သူငယ်ချင်းတွေနဲ့ လက်ဖက်ရည်သောက်ပြီး စကားပြောရင်း ညနေတစ်ခုလုံး ကုန်သွားတယ်။ ရန်ကုန်က လမ်းဘေးဆိုင်လေးကို လွမ်းနေတာ ဒီရောက်မှ ပြေသွားတယ်။ ဝက်သားနီလည်း အရမ်းကောင်းတယ်ဗျ။",en:"Spent a whole evening here with friends over milk tea. Finally cured my homesickness for Yangon's street tea shops. The pork curry is excellent too.",ko:"친구들과 밀크티를 마시며 저녁 내내 이야기했어요. 양곤의 길거리 찻집이 그리웠는데 여기서 풀렸네요. 돼지고기 커리도 최고예요."}},
 {name:"박지우 (Ji-woo)",rating:4,time:"2026-11-28",msg:{my:"မြန်မာအစားအစာ ပထမဆုံး စားဖူးတာပါ။ လက်ဖက်သုပ်က ထူးဆန်းပေမယ့် အရမ်းစွဲဖို့ကောင်းတယ်! နောက်တစ်ခါ ကြက်သားဆီပြန် စားဖို့ ပြန်လာမယ်။ ဆိုင်က လူတွေလည်း ဖော်ရွေတယ်။",en:"My first time trying Burmese food. The tea leaf salad was unusual but so addictive! Coming back for the chicken curry. Very friendly staff.",ko:"미얀마 음식은 처음이었어요. 찻잎 샐러드가 낯설지만 정말 중독성 있어요! 다음엔 치킨 커리 먹으러 다시 올게요. 직원분들도 친절해요."}}];
let mRate=0,mShown=6,mRemote=[],mLast=0;
const mLocal=()=>JSON.parse(localStorage.getItem("sm_reviews")||"[]");
function mFmtDate(s){const d=new Date(s);if(isNaN(d))return String(s||"");return d.toLocaleDateString(lang==="ko"?"ko-KR":lang==="my"?"my-MM":"en-GB",{year:"numeric",month:"short",day:"numeric"});}
function mAll(){const mine=mLocal().map(r=>({...r,mine:1}));const seen=new Set(mRemote.map(r=>r.name+"|"+String(r.msg).slice(0,40)));
 const list=[...mine.filter(r=>!seen.has(r.name+"|"+String(r.msg).slice(0,40))),...mRemote].sort((a,b)=>new Date(b.time)-new Date(a.time));
 return mRemote.length>=3?list:[...list,...SAMPLE_REVIEWS];}
function renderStars(){$("#mStars").innerHTML=[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="${n===mRate}" aria-label="${esc(t("mStar",{n}))}" class="${n<=mRate?"on":""}" onclick="mRate=${n}===mRate?0:${n};renderStars()" onmouseenter="mHover(${n})" onmouseleave="mHover(0)">★</button>`).join("")+(mRate?`<a class="clr" href="#" onclick="mRate=0;renderStars();return false">${t("mClear")}</a>`:"");}
function mHover(n){document.querySelectorAll("#mStars button").forEach((b,i)=>b.classList.toggle("on",n?i<n:i<mRate));}
function mCountUpd(){const n=$("#mMsg").value.length;const c=$("#mCount");c.lastElementChild.textContent=t("mCount",{n});c.classList.toggle("warn",n>=430&&n<500);c.classList.toggle("max",n>=500);$("#mBar").style.width=(n/5)+"%";}
function renderWall(newKey){const all=mAll();
 $("#memWall").innerHTML=all.slice(0,mShown).map(r=>{const msg=typeof r.msg==="object"?(r.msg[lang]||r.msg.my):r.msg;const rt=Math.max(0,Math.min(5,Number(r.rating)||0));const key=r.name+"|"+r.time;
  return `<article class="mcard ${r.mine?"mineC":""} ${newKey&&key===newKey?"new":""}"><span class="mine">${t("mMine")}</span>${rt?`<div class="st" aria-label="${esc(t("mStar",{n:rt}))}">${"★".repeat(rt)}<i>${"★".repeat(5-rt)}</i></div>`:""}<p>${esc(msg)}</p><div class="who"><span class="av">${esc([...String(r.name||"?").trim()][0]||"?")}</span><div><b>${esc(r.name)}</b><small>${esc(mFmtDate(r.time))}</small></div></div></article>`}).join("");
 $("#memMore").hidden=all.length<=mShown;}
async function loadReviews(){if(!API_URL)return;try{const r=await fetch(API_URL+"?action=reviews").then(r=>r.json());if(r&&Array.isArray(r.reviews)){mRemote=r.reviews.filter(x=>x&&x.msg).map(x=>({name:String(x.name||"").slice(0,60),rating:Number(x.rating)||0,msg:String(x.msg).slice(0,500),time:x.time}));renderWall();}}catch(e){}}
$("#memForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,st=$("#mStatus");st.className="memMsg";
 const F=f.elements,name=F.name.value.trim().slice(0,60),msg=F.msg.value.trim().slice(0,500);
 if(F.website.value)return;
 if(!name){st.classList.add("err");st.textContent=t("mErrName");F.name.focus();return}
 if(!msg){st.classList.add("err");st.textContent=t("mErrMsg");F.msg.focus();return}
 if(Date.now()-mLast<30000){st.classList.add("err");st.textContent=t("mWait");return}
 const btn=$("#mSend");btn.disabled=true;st.textContent=t("mSending");
 const rec={name,rating:mRate,msg,time:new Date().toISOString()};
 const mine=mLocal();mine.unshift(rec);localStorage.setItem("sm_reviews",JSON.stringify(mine.slice(0,20)));
 if(API_URL){try{await fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"review",...rec,lang})});}catch(err){}}
 mLast=Date.now();renderWall(rec.name+"|"+rec.time);st.textContent=t("mOk",{name});
 f.reset();mRate=0;renderStars();mCountUpd();btn.disabled=false;
 const first=$("#memWall .mcard");if(first&&innerWidth<900)first.scrollIntoView({behavior:"smooth",block:"center"});});
$("#mMsg").addEventListener("input",mCountUpd);
$("#memMore").onclick=()=>{mShown+=6;renderWall();};
function renderMem(){renderStars();mCountUpd();renderWall();}

function renderAll(){renderMem();renderSig();renderTabs();renderMenu();renderCart();if(viewMode==="book")renderBook();
 const lv=$("#live");lv.classList.toggle("off",!live);lv.lastElementChild.textContent=live?t("liveOn"):t("liveOff");}
function renderSig(){$("#sig").innerHTML=MENU.filter(m=>m.sig).slice(0,3).map((m,i)=>`<article class="card rv in ${isOut(m)?"out":""}"><div class="im"><img loading="lazy" src="${m.img||U("1547592180-85f173990554")}" alt=""></div><div class="tx"><h3>${m.name[lang]}</h3><p>${m.desc[lang]}</p><span class="pr">${money(m.price)}</span>${!isOut(m)&&m.stock!==""&&m.stock!=null?` <span class="left${Number(m.stock)<=5?" low":""}">${t("left",{n:Number(m.stock)})}</span>`:""}<br>${isOut(m)?`<span class="so">${t("soldOut")}</span>`:`<button class="add" style="margin-top:12px" onclick="addItem('${m.id}')">${t("add")}</button>`}</div></article>`).join("");}
function renderTabs(){const cats=["all",...new Set(MENU.map(m=>m.cat))];$("#tabs").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" onclick="cat='${c}';renderTabs();renderMenu()">${t("cat_"+c)||c}</button>`).join("");}
function renderMenu(){$("#mlist").innerHTML=MENU.filter(m=>cat==="all"||m.cat===cat).map(m=>{const o=isOut(m);const s=Number(m.stock);
 return `<div class="mi ${o?"out":""} ${m.img?"hasimg":""}">${m.img?`<img class="th" loading="lazy" src="${m.img}" alt="">`:""}<div><div class="row"><h4>${m.name[lang]}${m.tag?`<span class="tag">${m.tag}</span>`:""}</h4><span class="dots2"></span><span class="pr">${money(m.price)}</span></div><p>${m.desc[lang]||""}</p>
 <div class="meta"><span>${o?`<span class="so">${t("soldOut")}</span>`:(m.stock!==""&&m.stock!=null&&s>0?`<span class="left${s<=5?" low":""}">${t("left",{n:s})}</span>`:"")}</span><button class="add" ${o?"disabled":""} onclick="addItem('${m.id}')">${o?t("soldOut"):t("add")}</button></div></div></div>`}).join("");}

function addItem(id){const m=MENU.find(x=>x.id===id);if(!m||isOut(m))return;const q=(cart[id]||0)+1;if(m.stock!==""&&m.stock!=null&&q>Number(m.stock))return;cart[id]=q;renderCart();
 const b=$("#cartbtn");b.animate([{transform:"scale(1)"},{transform:"scale(1.12)"},{transform:"scale(1)"}],{duration:350});}
function chg(id,d){cart[id]=(cart[id]||0)+d;const m=MENU.find(x=>x.id===id);if(m&&m.stock!==""&&m.stock!=null&&cart[id]>Number(m.stock))cart[id]=Number(m.stock);if(cart[id]<=0)delete cart[id];renderCart();}
function renderCart(){const ids=Object.keys(cart);const n=ids.reduce((s,i)=>s+cart[i],0);$("#ccount").textContent=n;$("#cartbtn").classList.toggle("show",n>0);
 $("#citems").innerHTML=ids.length?ids.map(i=>{const m=MENU.find(x=>x.id===i);return m?`<div class="ci"><div class="nm">${m.name[lang]}<small>${money(m.price)}</small></div><div class="qty"><button onclick="chg('${i}',-1)">−</button><span>${cart[i]}</span><button onclick="chg('${i}',1)">+</button></div></div>`:""}).join(""):`<p class="lead" style="margin:20px 0">${t("empty")}</p>`;
 const _tot=ids.reduce((s,i)=>{const m=MENU.find(x=>x.id===i);return s+(m?m.price*cart[i]:0)},0);$("#ctotal").textContent=money(_tot);$("#cbtot").textContent=n?"· "+money(_tot):"";document.body.classList.toggle("hasCart",n>0);
 $("#tables").innerHTML=TABLES.map(x=>`<button type="button" class="${table===x.no?"on":""}" ${x.open?"":"disabled"} onclick="table=(table===${x.no}?null:${x.no});renderCart()">${x.no}</button>`).join("");}
function openCart(){$("#drawer").classList.add("open");renderCart();}
function closeCart(){$("#drawer").classList.remove("open");}

async function api(body){const r=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)});return r.json();}

async function sendOrder(){const err=$("#oerr");err.textContent="";const ids=Object.keys(cart);
 if(!ids.length)return err.textContent=t("errEmpty");
 const items=ids.map(i=>{const m=MENU.find(x=>x.id===i);return{id:i,name:m.name.my+" / "+m.name.en,qty:cart[i],price:m.price}});
 const total=items.reduce((s,i)=>s+i.qty*i.price,0);const btn=$("#osend");btn.disabled=true;btn.querySelector("em").textContent=t("sending");
 try{let res;
  if(API_URL){res=await api({action:"order",type:table?"dine":"take",table:table||"",items,total,note:$("#onote").value,lang});}
  else{for(const it of items){const m=MENU.find(x=>x.id===it.id);if(isOut(m)||it.qty>m.stock){res={ok:false,error:"soldout",id:it.id};break}}
   if(!res){items.forEach(it=>{MENU.find(x=>x.id===it.id).stock-=it.qty});res={ok:true,orderId:"SM"+String(Date.now()).slice(-5)};await new Promise(r=>setTimeout(r,700));}}
  if(!res.ok){if(res.error==="soldout"){const m=MENU.find(x=>x.id===res.id);err.textContent=t("errSold",{name:m?m.name[lang]:res.id});await loadMenu();}else err.textContent=res.error||t("errNet");return;}
  orderId=res.orderId;localStorage.setItem("sm_order",orderId);
  $("#ook").textContent=t("orderOk",{id:orderId,t:table?(lang==="my"?"ခုံ ":lang==="ko"?"테이블 ":"table ")+table:t("noTableName")});$("#paybox").style.display="block";
  document.querySelector(".panel .rf").style.display="none";$("#citems").style.opacity=.5;
  cart={};renderAll();$("#cartbtn").classList.add("show");
 }catch(e){err.textContent=t("errNet")}finally{btn.disabled=false;btn.querySelector("em").textContent=t("sendOrder")}}

/* receipt slip */
let slipData=null;
$("#slip").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const img=new Image();const rd=new FileReader();
 rd.onload=()=>{img.onload=()=>{const c=document.createElement("canvas");const sc=Math.min(1,1200/Math.max(img.width,img.height));c.width=img.width*sc;c.height=img.height*sc;c.getContext("2d").drawImage(img,0,0,c.width,c.height);slipData=c.toDataURL("image/jpeg",.82);$("#slipPrev").src=slipData;$("#slipPrev").classList.add("show");$("#dropTx").textContent=f.name;};img.src=rd.result};rd.readAsDataURL(f);});
async function sendSlip(){const st=$("#pstat");if(!slipData){st.textContent=t("slipNeed");return}
 const b=$("#slipSend");b.disabled=true;
 try{if(API_URL){const r=await api({action:"slip",orderId,image:slipData});if(!r.ok)throw 0;}
  st.textContent="✓ "+t("slipSent");startPoll();}catch(e){st.textContent=t("errNet");b.disabled=false}}
function startPoll(){clearInterval(poll);
 if(!API_URL){setTimeout(()=>confirmed(),6000);return}
 poll=setInterval(async()=>{try{const r=await fetch(API_URL+"?action=status&id="+encodeURIComponent(orderId)).then(r=>r.json());if(r.confirmed)confirmed();}catch(e){}},8000);}
function confirmed(){clearInterval(poll);localStorage.removeItem("sm_order");$("#mTitle").textContent=t("okTitle");$("#mText").textContent=t("okText",{id:orderId});$("#modal").classList.add("open");
 try{const a=new (window.AudioContext||window.webkitAudioContext)();[880,1320].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,a.currentTime+i*.18);g.gain.exponentialRampToValueAtTime(.2,a.currentTime+i*.18+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+i*.18+.5);o.start(a.currentTime+i*.18);o.stop(a.currentTime+i*.18+.55)})}catch(e){}
 $("#pstat").textContent="✓ "+t("okTitle");$("#paybox").style.display="none";document.querySelector(".panel .rf").style.display="";$("#citems").style.opacity=1;closeCart();renderCart();}

/* load menu & tables from Google Sheet */
async function loadMenu(){if(!API_URL){live=false;return}
 try{const r=await fetch(API_URL+"?action=menu").then(r=>r.json());if(r.menu&&r.menu.length){MENU=r.menu.map(m=>{const li=localImg(m);if(li&&(!m.img||m.img.includes("images.unsplash.com")))m.img=li;return m});live=true}if(r.tables&&r.tables.length)TABLES=r.tables;if(r.gallery&&r.gallery.length){const im=[...document.querySelectorAll(".gal img")];r.gallery.forEach((g,i)=>{if(im[i]&&im[i].dataset.src!==g.img){im[i].src=g.img;im[i].dataset.src=g.img;im[i].alt=g.cap||""}})}if(r.settings&&JSON.stringify(r.settings)!==JSON.stringify(SETTINGS)){SETTINGS=r.settings;applySettings();setLang(lang);}}catch(e){live=false}renderAll();}

/* reservation form */
let rsel=new Set(),myRes=JSON.parse(localStorage.getItem("sm_res")||"null");
function tblBtns(sel,onclickFn,anyBtn){const taken=new Set(myRes&&myRes.tables||[]);
 return (anyBtn?`<button type="button" class="any ${sel.size?"":"on"}" onclick="${onclickFn}(0)">${t("rTableAny")}</button>`:"")+
 TABLES.map(x=>{const mine=taken.has(x.no)&&!x.open;return `<button type="button" class="${sel.has(x.no)?"on":""} ${mine?"mine":""}" ${x.open?"":"disabled"} title="${mine?t("rMine"):""}" onclick="${onclickFn}(${x.no})">${x.no}</button>`}).join("");}
function pickR(n){if(!n)rsel.clear();else rsel.has(n)?rsel.delete(n):rsel.add(n);renderRTables();}
function pickE(n){if(rsel.has(n))rsel.delete(n);else rsel.add(n);renderRTables();}
function renderRTables(){const el=$("#rtables");if(!el)return;const n=TABLES.filter(x=>x.open).length;
 $("#rfree").textContent=t("freeTables",{n,t:TABLES.length});
 [...rsel].forEach(x=>{if(!(TABLES.find(y=>y.no===x)||{}).open)rsel.delete(x)});
 $("#rtable").value=[...rsel].sort((a,b)=>a-b).join(",");
 const editing=$("#redit")&&$("#redit").classList.contains("open");
 el.innerHTML=editing?"":tblBtns(rsel,"pickR",true);
 $("#rsel").textContent=rsel.size&&!editing?t("rPicked",{l:[...rsel].sort((a,b)=>a-b).join(", ")}):"";
 const eb=$("#rebox");if(eb){eb.style.display=myRes?"":"none";if(myRes){$("#reinfo").textContent=t("rMyBooking",{id:myRes.id,d:myRes.date+" "+myRes.time,l:(myRes.tables||[]).join(", ")||t("rTableAny")});
  $("#etables").innerHTML=editing?tblBtns(rsel,"pickE",false):"";}}}
function openEdit(){rsel.clear();$("#redit").classList.add("open");$("#rf").classList.add("editing");renderRTables();$("#redit").scrollIntoView({block:"center",behavior:"smooth"});}
function closeEdit(){rsel.clear();$("#redit").classList.remove("open");$("#rf").classList.remove("editing");renderRTables();}
async function saveEdit(){if(!myRes)return;const add=[...rsel].sort((a,b)=>a-b);const st=$("#estat");if(!add.length){st.textContent=t("rPickOne");return}
 const btn=$("#esave");btn.disabled=true;st.textContent=t("sending");
 try{let r={ok:true};if(API_URL)r=await api({action:"reserveAdd",id:myRes.id,tables:add.join(","),name:myRes.name,phone:myRes.phone});
  if(!r.ok){st.textContent=r.error==="table closed"?t("rTaken"):t("errNet");await loadMenu();return}
  add.forEach(n=>{const tb=TABLES.find(x=>x.no===n);if(tb)tb.open=false});myRes.tables=[...new Set([...(myRes.tables||[]),...add])].sort((a,b)=>a-b);localStorage.setItem("sm_res",JSON.stringify(myRes));
  st.textContent=t("rAdded",{l:add.join(", ")});closeEdit();renderAll();setTimeout(loadMenu,2500);}
 catch(e){st.textContent=t("errNet")}finally{btn.disabled=false}}
$("#rf").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,btn=f.querySelector("button[type=submit]");if(btn.disabled)return;
 const d=Object.fromEntries(new FormData(f));const tl=d.table?d.table.split(",").map(Number):[];
 if(d.table)d.note=("[ခုံ "+d.table+"] "+(d.note||"")).trim();
 btn.disabled=true;const ok=$("#rok");
 try{let r={ok:true,id:"R"+String(Date.now()).slice(-6)};if(API_URL)r=await api({action:"reserve",...d});
  if(r&&r.ok===false){ok.textContent=r.error==="table closed"?t("rTaken"):t("errNet");ok.classList.add("show");await loadMenu();return}
  tl.forEach(n=>{const tb=TABLES.find(x=>x.no===n);if(tb)tb.open=false});
  myRes={id:(r&&r.id)||"R"+String(Date.now()).slice(-6),name:d.name,phone:d.phone,date:d.date,time:d.time,tables:tl};localStorage.setItem("sm_res",JSON.stringify(myRes));
  ok.textContent=t("resOk",{name:d.name,date:d.date,time:d.time,g:d.guests})+(tl.length?" ("+t("rPicked",{l:tl.join(", ")})+")":"");ok.classList.add("show");
  f.reset();rsel.clear();renderAll();setTimeout(loadMenu,2500);}
 catch(_){ok.textContent=t("errNet");ok.classList.add("show")}finally{btn.disabled=false}});

/* hero slideshow */
const slides=[...document.querySelectorAll(".slide")],dots=[...document.querySelectorAll("#dots b")];let si=0;
function show(i){slides[si].classList.remove("on");dots[si].classList.remove("on");si=i;slides[si].classList.add("on");dots[si].classList.add("on")}
dots.forEach((d,i)=>d.onclick=()=>show(i));setInterval(()=>show((si+1)%slides.length),6500);

/* header + reveal */
addEventListener("scroll",()=>$("#hdr").classList.toggle("scrolled",scrollY>40),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
document.querySelectorAll("#links a").forEach(a=>a.addEventListener("click",()=>links.classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
$('#rf [name=date]').min=new Date().toISOString().slice(0,10);

MENU.forEach(m=>{const li=localImg(m);if(li&&(!m.img||m.img.includes("images.unsplash.com")))m.img=li});
if(PAGE==="food")setView(viewMode);setLang(localStorage.getItem("sm_lang")||"my");loadMenu();loadReviews();setInterval(loadMenu,15000);
const pending=localStorage.getItem("sm_order");if(pending&&API_URL&&PAGE==="food"){orderId=pending;startPoll();}

/* ===== premium layer ===== */
window.addEventListener("load",()=>setTimeout(()=>$("#pre").classList.add("done"),900));
setTimeout(()=>$("#pre").classList.add("done"),3500);
function splitHero(){const h=document.querySelector(".hero h1");if(!h)return;let k=0;h.innerHTML=(T[lang].heroTitle||"").split("<br>").map(line=>line.split(" ").map(w=>`<span class="w" style="animation-delay:${1.1+(k++)*.12}s">${w}</span>`).join(" ")).join("<br>");}
function renderMarq(){const names=MENU.map(m=>m.name[lang]).filter(Boolean);if(!names.length)return;const one=names.map(n=>`<span>${n}</span><i>✦</i>`).join("");$("#marq").innerHTML=one+one;}
const _setLang=setLang;setLang=function(l){_setLang(l);splitHero();renderMarq();};
const _renderAll=renderAll;renderAll=function(){_renderAll();renderMarq();};
/* parallax + progress */
const bands=[...document.querySelectorAll(".pband .bgi")];
function onScroll(){const y=scrollY,h=innerHeight;bands.forEach(b=>{const r=b.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<h)b.style.transform=`translateY(${(r.top+r.height/2-h/2)*-.18}px)`});
 const p=y/(document.body.scrollHeight-h);$("#totop circle").style.strokeDashoffset=138-138*p;$("#totop").classList.toggle("show",y>700);}
addEventListener("scroll",onScroll,{passive:true});onScroll();
/* count up */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||"";const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
document.querySelectorAll("[data-n]").forEach(e=>cio.observe(e));
/* lightbox */
let lbi=0;const galA=[...document.querySelectorAll(".gal a")];
function lbShow(k){lbi=(k+galA.length)%galA.length;const ci=galA[lbi].querySelector("img");const im0=ci.src;
 const img=$("#lb img");img.classList.remove("in");void img.offsetWidth;img.src=im0.includes("unsplash")?im0.replace(/w=\d+/,"w=1800"):im0;img.classList.add("in");
 $("#lbcap").textContent=(ci.dataset.src&&ci.alt)?ci.alt:t("gc"+(lbi+1));$("#lbcnt").textContent=(lbi+1)+" / "+galA.length;
 const fc=document.querySelector("#lb figcaption");fc.style.animation="none";void fc.offsetWidth;fc.style.animation="";}
function lbOpen(k){lbShow(k);$("#lb").classList.add("open");document.body.style.overflow="hidden";}
function lbClose(){$("#lb").classList.remove("open");document.body.style.overflow="";}
function lbGo(d){lbShow(lbi+d);}
galA.forEach((a,gi)=>a.addEventListener("click",e=>{e.preventDefault();lbOpen(gi)}));
$("#lb").addEventListener("click",e=>{if(e.target.id==="lb"||e.target.tagName==="FIGURE")lbClose()});
addEventListener("keydown",e=>{if(!$("#lb").classList.contains("open"))return;if(e.key==="Escape")lbClose();if(e.key==="ArrowRight")lbGo(1);if(e.key==="ArrowLeft")lbGo(-1)});
let lbx0=null,lby0=0;$("#lb").addEventListener("touchstart",e=>{lbx0=e.touches[0].clientX;lby0=e.touches[0].clientY},{passive:true});
$("#lb").addEventListener("touchend",e=>{if(lbx0==null)return;const dx=e.changedTouches[0].clientX-lbx0,dy=e.changedTouches[0].clientY-lby0;lbx0=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))lbGo(dx<0?1:-1);else if(dy>90)lbClose();},{passive:true});
/* mobile nav close on click */
document.querySelectorAll("#mnav a").forEach(a=>a.addEventListener("click",()=>mnav.classList.remove("open")));
/* hero slide counter */
setInterval(()=>{const i=[...document.querySelectorAll(".hero .slide")].findIndex(x=>x.classList.contains("on"));$("#cnum").textContent="0"+(i+1)},500);

/* ===== owner settings from Google Sheet (Settings tab) ===== */
let SETTINGS={};
function applySettings(){
 for(const [k,v] of Object.entries(SETTINGS)){
  if(k in T.my){["my","en","ko"].forEach(l=>{const x=(v[l]||v.my||"");if(x!==""||k==="notice")T[l][k]=x;});continue;}
  const val=v.my||v.en||"";if(val==="")continue;
  document.querySelectorAll(`[data-s="${k}"]`).forEach(e=>e.textContent=val);
  document.querySelectorAll(`[data-sh="${k}"]`).forEach(e=>e.href=val);
  if(k==="phone")$("#callcard").href="tel:"+val.replace(/[^\d+]/g,"");
  if(k==="brand")document.title=val+" | "+((SETTINGS.brandEn||{}).my||"Restaurant");
 }}
function renderFree(){const n=TABLES.filter(x=>x.open).length,tt=TABLES.length;
 $("#free").textContent=t("freeTables",{n,t:tt});
 $("#freeLine").style.display=tt?"":"none";$("#freeTx").textContent=n?t("freeToday",{n,t:tt}):t("noTable");
 const nt=(T[lang].notice||"").trim();$("#noticeTx").textContent=nt;const nb=$("#notice");if(nb){nb.classList.toggle("show",!!nt);document.body.classList.toggle("has-notice",!!nt);document.documentElement.style.setProperty("--nh",nt?nb.offsetHeight+"px":"0px");}}
const _renderAll2=renderAll;renderAll=function(){_renderAll2();renderFree();renderRTables();};
setLang(lang);
