const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));
app.use(express.urlencoded({extended:true}));

// حماية: الشيت في متغير سري في Vercel
const SHEET_URL = process.env.SHEET_URL || 'https://script.google.com/macros/s/AKfycbwamCmEnK70XDh8g74BqOpfzBPent7xKsHqav4j-fdTUmqcDYlE1hzwDbeZ9IhiEMkn/exec';

app.get('/api/data', async (req,res)=>{
  try{
    let r = await fetch(SHEET_URL);
    let d = await r.json();
    res.json(d);
  }catch(e){ res.json({doctors:[],users:[]}); }
});
app.post('/api/add', async (req,res)=>{
  let {cat, name, phone, text} = req.body;
  await fetch(SHEET_URL, {method:'POST', body: JSON.stringify({type:'add', cat, name, phone, text})});
  res.json({ok:true});
});
app.post('/api/register', async (req,res)=>{
  let {name, phone, pass, security} = req.body;
  let r = await fetch(SHEET_URL, {method:'POST', body: JSON.stringify({type:'register', name, phone, pass, security})});
  let d = await r.json();
  res.json(d);
});
app.post('/api/login', async (req,res)=>{
  let {phone, pass} = req.body;
  let r = await fetch(SHEET_URL, {method:'POST', body: JSON.stringify({type:'login', phone, pass})});
  let d = await r.json();
  res.json(d);
});
app.post('/api/reset-password', async (req,res)=>{
  let {phone, security, pass} = req.body;
  let r = await fetch(SHEET_URL, {method:'POST', body: JSON.stringify({type:'reset', phone, security, pass})});
  let d = await r.json();
  res.json(d);
});

// ===== صفحة الدخول =====
app.get('/login', (req,res)=>{
res.send(`
<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>دخول | برهمتوش</title>
<meta name="copyright" content="Barhamtush - All Rights Reserved 2026">
<style>*{box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}body{margin:0;background:#0b2f23;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;color:#fff;-webkit-user-select:none;user-select:none}.box{background:#123f2f;padding:30px;border-radius:20px;width:100%;max-width:420px;text-align:center}.box h1{margin:0 0 5px}.box p{opacity:.8}.box input{width:100%;padding:14px;border-radius:12px;border:0;margin-bottom:12px;font-size:16px}.box button{width:100%;padding:14px;border:0;border-radius:12px;font-weight:900;font-size:16px;cursor:pointer;background:#f2c14e;color:#0b2f23;margin-bottom:10px}.box a{color:#f2c14e;text-decoration:none;display:block;margin-top:15px}</style></head><body>
<!-- © 2026 Barhamtush | Do Not Copy -->
<div class=box><h1>برهمتوش 💚</h1><p id=subTitle>دخول لحسابك</p>
<div id=regBox style="display:none"><input id=logName placeholder="الاسم"><input id=logSecurity placeholder="كلمة أمان - افتكرها كويس، مثلا اسم والدتك"></div>
<input id=logPhone placeholder="رقم الموبايل">
<input id=logPass type="password" placeholder="كلمة السر">
<button id=mainBtn onclick="doLogin()">دخول ✅</button>
<button id=switchBtn onclick="showRegister()" style="background:#fff">اعمل حساب جديد 📝</button>
<a href="#" onclick="showReset();return false;">نسيت كلمة السر؟ 🤔</a>
<a href="#" onclick="contactAdmin();return false;" style="color:#25D366">نسيت كلمة الأمان كمان؟ كلم الأدمن واتساب 💬</a>
<a href="/">⬅ رجوع للرئيسية</a>
</div>
<script>
document.addEventListener('contextmenu', e=>e.preventDefault());
document.addEventListener('keydown', e=>{
  if(e.key==='F12' || (e.ctrlKey && e.shiftKey && (e.key==='I'||e.key==='J'||e.key==='C')) || (e.ctrlKey && (e.key==='u'||e.key==='U'||e.key==='s'||e.key==='S'))) e.preventDefault();
});
function showRegister(){
  document.getElementById('regBox').style.display='block';
  document.getElementById('logName').style.display='block';
  document.getElementById('subTitle').innerText='اعمل حساب جديد';
  document.getElementById('logPass').placeholder='كلمة السر';
  document.getElementById('mainBtn').innerText='اعمل الحساب ✅';
  document.getElementById('mainBtn').setAttribute('onclick','doRegister()');
  document.getElementById('switchBtn').innerText='عندي حساب، ادخل 👤';
  document.getElementById('switchBtn').setAttribute('onclick','showLogin()');
}
function showLogin(){
  document.getElementById('regBox').style.display='none';
  document.getElementById('subTitle').innerText='دخول لحسابك';
  document.getElementById('logPass').placeholder='كلمة السر';
  document.getElementById('mainBtn').innerText='دخول ✅';
  document.getElementById('mainBtn').setAttribute('onclick','doLogin()');
  document.getElementById('switchBtn').innerText='اعمل حساب جديد 📝';
  document.getElementById('switchBtn').setAttribute('onclick','showRegister()');
}
function showReset(){
  document.getElementById('regBox').style.display='block';
  document.getElementById('logName').style.display='none';
  document.getElementById('logSecurity').placeholder='كلمة الأمان بتاعتك';
  document.getElementById('subTitle').innerText='غير كلمة السر بكلمة الأمان';
  document.getElementById('logPass').placeholder='كلمة السر الجديدة';
  document.getElementById('mainBtn').innerText='غير كلمة السر ✅';
  document.getElementById('mainBtn').setAttribute('onclick','doReset()');
  document.getElementById('switchBtn').innerText='رجوع للدخول ⬅';
  document.getElementById('switchBtn').setAttribute('onclick','showLogin()');
}
async function doRegister(){
  let name=document.getElementById('logName').value;
  let phone=document.getElementById('logPhone').value;
  let pass=document.getElementById('logPass').value;
  let security=document.getElementById('logSecurity').value;
  if(!name||!phone||!pass||!security){alert('املا كل البيانات، وكلمة الأمان مهمة');return;}
  let r=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,phone,pass,security})});
  let d=await r.json();
  if(!d.ok){alert(d.msg);return;}
  localStorage.setItem('user',JSON.stringify({name,phone}));
  alert('حسابك اتعمل، أهلا يا '+name+' 💚');
  location.href='/';
}
async function doLogin(){
  let phone=document.getElementById('logPhone').value;
  let pass=document.getElementById('logPass').value;
  if(!phone||!pass){alert('اكتب الرقم وكلمة السر');return;}
  let r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone,pass})});
  let d=await r.json();
  if(!d.ok){alert(d.msg);return;}
  localStorage.setItem('user',JSON.stringify({name:d.name,phone}));
  alert('دخلت بنجاح، أهلا يا '+d.name+' 💚');
  location.href='/';
}
async function doReset(){
  let phone=document.getElementById('logPhone').value;
  let security=document.getElementById('logSecurity').value;
  let pass=document.getElementById('logPass').value;
  if(!phone||!security||!pass){alert('اكتب الرقم وكلمة الأمان والباسورد الجديد');return;}
  let r=await fetch('/api/reset-password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone,security,pass})});
  let d=await r.json();
  if(!d.ok){alert(d.msg);return;}
  localStorage.setItem('user',JSON.stringify({name:d.name,phone}));
  alert('كلمة السر اتغيرت، دخلت يا '+d.name+' 💚');
  location.href='/';
}
function contactAdmin(){
  let phone = document.getElementById('logPhone').value;
  if(!phone){ alert('اكتب رقم موبايلك الأول'); return; }
  let msg = 'سلام عليكم، انا نسيت كلمة السر وكلمة الأمان في موقع برهمتوش، رقمي: ' + phone + ' ممكن تساعدني؟';
  window.open('https://wa.me/201276776298?text=' + encodeURIComponent(msg), '_blank');
}
</script></body></html>
`);
});

// ===== الرئيسية =====
app.get('/', (req,res)=>{
res.send(`
<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>برهمتوش | barahmtush.eg</title>
<meta name="copyright" content="Barhamtush - All Rights Reserved 2026">
<style>
*{box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif}
body{margin:0;background:linear-gradient(180deg,#d6ead0 0%,#fdf8e7 100%);color:#222;-webkit-user-select:none;user-select:none}
header{background:#0b2f23;color:#fff;padding:8px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px}
header b{font-size:18px;line-height:1;white-space:nowrap} header b span{color:#f2c14e;font-size:14px}
header a{color:#0b2f23;background:#f2c14e;padding:6px 12px;border-radius:20px;font-weight:bold;font-size:13px;line-height:1;white-space:nowrap;display:flex;align-items:center}
.hero{display:flex;align-items:center;background:linear-gradient(to left,rgba(11,47,35,0.95) 40%,rgba(11,47,35,0.2)),url('https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/village.jpg');background-size:cover;background-position:center 30%;background-color:#0b2f23;color:#fff;padding:55px 5%;min-height:420px}
.hero h1{font-size:42px;margin:0} .hero p{font-size:18px;opacity:.9}
.wrap{padding:20px 5%;background:linear-gradient(180deg,#d6ead0 0%,#fdf8e7 100%)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px;margin:20px 0}
.card img{width:100%;height:150px;object-fit:cover;border-radius:12px;pointer-events:none}
.card{transition:transform .3s ease, box-shadow .3s ease; cursor:pointer}
.card:hover{transform:scale(1.06) translateY(-5px); box-shadow:0 12px 25px rgba(0,0,0,.25)}
.item{background:#fff;padding:14px;border-radius:14px;margin-bottom:10px;box-shadow:0 2px 8px rgba(0,0,0,.06)}
.item b{font-size:18px;color:#0b2f23}
.item span{color:#0b7a55;font-weight:bold;display:block;margin:4px 0}
.item a{background:#25D366;color:#fff;padding:8px 14px;border-radius:20px;display:inline-block;margin-top:8px;text-decoration:none}
.form{background:#0b2f23;padding:22px;border-radius:18px;margin-top:20px}
.form h3{color:#f2c14e}
.form input,.form select,.form textarea{background:#fff;color:#0b2f23;border:0;border-radius:12px;padding:13px;width:100%;display:block;margin-bottom:12px;-webkit-user-select:text;user-select:text}
.form textarea{min-height:70px}
.form button{background:#f2c14e;color:#0b2f23;border:0;padding:14px;border-radius:12px;font-weight:900;width:100%;cursor:pointer}
.form{overflow:visible}
.form select{position:relative;z-index:20;background:#fff;margin-bottom:20px}
.form textarea{position:relative;z-index:1}
.form select option{padding:12px;background:#fff;color:#0b2f23}
footer{background:#0b2f23;color:#fff;text-align:center;padding:18px;margin-top:30px}
</style></head><body>
<!-- © 2026 Barhamtush | Do Not Copy - barahmtush.eg -->
<header><b>برهمتوش <span>| barahmtush.eg</span></b><div id=headerBtns style="display:flex;gap:6px;align-items:center"><a href="#add">+ سجل</a><a id=loginBtn href="/login" style="background:#fff;color:#0b2f23">دخول 👤</a></div></header>
<div class=hero><div><h1>برهمتوش 💚</h1><p>كل خدمات بلدنا في مكان واحد - دكاترة، محلات، تكاتك، شغل وأخبار</p></div></div>
<div class=wrap>
<input id=search oninput="filterCards()" placeholder="🔍 دور على أي خدمة... دكتور، محل، توكتوك" style="width:100%;padding:14px;border-radius:14px;border:0;margin-bottom:10px;font-size:16px">
<div id=catView style="display:none">
<button onclick="backHome()" style="background:#0b2f23;color:#fff;padding:10px 18px;border:none;border-radius:20px;margin-bottom:15px;cursor:pointer">⬅ رجوع للرئيسية</button>
<h2 id=catTitle style="color:#0b2f23"></h2>
<button id=addInCatBtn onclick="goAdd()" style="background:#f2c14e;color:#0b2f23;padding:12px 18px;border:none;border-radius:12px;font-weight:900;width:100%;margin-bottom:15px;cursor:pointer;font-size:16px">+ سجل هنا ✅</button>
<div id=catList></div>
</div>
<div id=homeView>
<div class=grid>
<div class=card onclick="show('doctors')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/doctor.jpg"><b>دكاترة</b><p>دكاترة برهمتوش</p></div>
<div class=card onclick="show('tuk')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/tuk.jpg"><b>سواقين التكاتك</b><p>تكاتك برهمتوش</p></div>
<div class=card onclick="show('shops')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/shop2.jpg"><b>محلات</b><p>محلات برهمتوش</p></div>
<div class=card onclick="show('jobs')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/job.jpg"><b>شغل</b><p>شغل ووظايف</p></div>
<div class=card onclick="show('news')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/news.jpg"><b>أخبار البلد</b><p>اخبار برهمتوش</p></div>
<div class=card onclick="show('pharmacy')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/pharmacy.jpg"><b>صيدليات</b><p>صيدليات برهمتوش</p></div>
<div class=card onclick="show('workers')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/workers.jpg"><b>صنايعية</b><p>سباك، كهربائي، نجار</p></div>
<div class=card onclick="show('teachers')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/teacher.jpg"><b>مدرسين</b><p>مدرسين ودروس برهمتوش</p></div>
<div class=card onclick="show('restaurants')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/restaurant.jpg"><b>مطاعم وأكل</b><p>مطاعم برهمتوش</p></div>
<div class=card onclick="show('barbers')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/barber.jpg"><b>حلاقين وكوافيرات</b><p>حلاقين برهمتوش</p></div>
<div class=card onclick="show('mobiles')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/mobile.jpg"><b>موبايلات</b><p>بيع وصيانة موبايلات</p></div>
<div class=card onclick="show('bakeries')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/bakery.jpg"><b>مخابز وأفران</b><p>عيش ومخبوزات</p></div>
<div class=card onclick="show('clothes')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/clothes.jpg"><b>محلات لبس</b><p>لبس رجالي وحريمي واطفال</p></div>
<div class=card onclick="show('vets')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/vet.jpg"><b>بيطري</b><p>دكاترة بهايم وطيور</p></div>
<div class=card onclick="show('nurseries')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/nursery.jpg"><b>حضانات</b><p>حضانات واطفال</p></div>
<div class=card onclick="show('cafes')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/cafe.jpg"><b>كافيهات وعصير</b><p>قهاوي وكافيهات</p></div>
<div class=card onclick="show('carwash')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/carwash.jpg"><b>مغسلة سيارات</b><p>غسيل عربيات وتكاتك</p></div>
<div class=card onclick="show('studios')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/studio.jpg"><b>ستوديو تصوير</b><p>تصوير افراح وبطايق</p></div>
<div class=card onclick="show('attar')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/attar.jpg"><b>عطارة</b><p>عطارة واعشاب</p></div>
<div class=card onclick="show('gold')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/gold.jpg"><b>محلات دهب</b><p>دهب وفضة</p></div>
<div class=card onclick="show('libraries')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/library.jpg"><b>مكتبات</b><p>كتب وادوات مدرسية</p></div>
<div class=card onclick="show('mechanics')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/mechanic.jpg"><b>ميكانيكا</b><p>ورش عربيات وتكاتك</p></div>
<div class=card onclick="show('shoes')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/shoes.jpg"><b>أحذية وشنط</b><p>جزم وشنط</p></div>
<div class=card onclick="show('gaming')"><img src="https://raw.githubusercontent.com/Kareem2392005/barhamtush/main/images/gaming.jpg"><b>بلايستيشن</b><p>بلايستيشن وسايبر</p></div>
</div>
<div class=form id=add>
<h3>سجل خدمتك مجانا 📝</h3>
<select id=cat>
<option value="doctors">دكتور</option><option value="tuk">سواق توكتوك</option><option value="shops">محل</option><option value="jobs">شغل</option><option value="news">خبر</option><option value="pharmacy">صيدلية</option><option value="workers">صنايعي</option><option value="teachers">مدرس</option><option value="restaurants">مطعم</option><option value="barbers">حلاق</option><option value="mobiles">محل موبايلات</option><option value="bakeries">مخبز</option><option value="clothes">محل لبس</option><option value="vets">دكتور بيطري</option><option value="nurseries">حضانة</option><option value="cafes">كافيه</option><option value="carwash">مغسلة</option><option value="studios">ستوديو</option><option value="attar">عطار</option><option value="gold">محل دهب</option><option value="libraries">مكتبة</option><option value="mechanics">ميكانيكي</option><option value="shoes">أحذية وشنط</option><option value="gaming">بلايستيشن</option>
</select>
<input id=name placeholder="الاسم / اسم المحل">
<input id=phone placeholder="رقم الموبايل">
<textarea id=text placeholder="التفاصيل - العنوان - المواعيد"></textarea>
<button id=addBtn onclick="addData()">سجل دلوقتي ✅</button>
</div>
</div>
</div>
<footer>برهمتوش - صنع بحب لأهل البلد 💚 | © 2026 جميع الحقوق محفوظة | barahmtush.eg</footer>
<div style="display:none">Barhamtush - Do Not Copy - barahmtush.eg - 2026</div>
<script>
// حماية برهمتوش
document.addEventListener('contextmenu', e=>e.preventDefault());
document.addEventListener('keydown', e=>{
  if(e.key==='F12' || (e.ctrlKey && e.shiftKey && (e.key==='I'||e.key==='J'||e.key==='C')) || (e.ctrlKey && (e.key==='u'||e.key==='U'||e.key==='s'||e.key==='S'))) e.preventDefault();
});
document.addEventListener('copy', e=>e.preventDefault());
let DATA = { doctors:[], shops:[], tuk:[], jobs:[], news:[], pharmacy:[], workers:[], teachers:[], mobiles:[], restaurants:[], barbers:[], bakeries:[], clothes:[], mechanics:[], vets:[], nurseries:[], cafes:[], carwash:[], studios:[], attar:[], gold:[], libraries:[], shoes:[], gaming:[] };
let currentCat = 'doctors';
let isAdding = false;
fetch('/api/data').then(r=>r.json()).then(d=>{DATA={...DATA, ...d};}).catch(()=>{});
let savedUser = JSON.parse(localStorage.getItem('user')||'null');
if(savedUser){
  document.getElementById('headerBtns').innerHTML = '<a href="#add">+ سجل</a><span style="background:#fff;color:#0b2f23;padding:6px 10px;border-radius:20px;font-weight:bold;font-size:13px;line-height:1;display:flex;align-items:center">👤 '+savedUser.name.split(' ')[0]+'</span><a href="#" onclick="localStorage.removeItem(\\'user\\');location.reload();return false;" style="background:none;color:#ccc;padding:0;font-size:13px;font-weight:normal">خروج</a>';
}
function filterCards(){
  let q = document.getElementById('search').value.toLowerCase();
  document.querySelectorAll('.card').forEach(c=>{ let txt = c.innerText.toLowerCase(); c.style.display = txt.includes(q) ? 'block' : 'none'; });
}
function show(k){
  currentCat = k;
  let titles={ doctors:'دكاترة برهمتوش 🩺',shops:'محلات برهمتوش 🛒', tuk:'سواقين التكاتك 🛺',jobs:'شغل ووظايف 💼', news:'أخبار البلد 📰',mechanics:'ميكانيكيين 🛠️', pharmacy:'صيدليات 💊',workers:'صنايعية 🧰', teachers:'مدرسين 📚',mobiles:'موبايلات 📱', restaurants:'مطاعم 🍽️',barbers:'حلاقين 💈', bakeries:'مخابز 🍞',clothes:'محلات لبس 👕', vets:'دكاترة بيطري 🐾',nurseries:'حضانات 🍼', cafes:'كافيهات ☕',carwash:'مغسلة سيارات 🚗', studios:'ستوديو تصوير 📸',attar:'عطارة 🌿', gold:'محلات دهب 💍',libraries:'مكتبات 📖', shoes:'أحذية وشنط 👟',gaming:'بلايستيشن 🎮'};
  let addLabels={ doctors:'+ سجل كدكتور هنا 🩺', tuk:'+ سجل كسواق توكتوك هنا 🛺', shops:'+ سجل محلك هنا 🛒', jobs:'+ سجل شغل هنا 💼', news:'+ سجل خبر هنا 📰', pharmacy:'+ سجل صيدلية هنا 💊', workers:'+ سجل كصنايعي هنا 🧰', teachers:'+ سجل كمدرس هنا 📚', mobiles:'+ سجل محل موبايلات هنا 📱', restaurants:'+ سجل مطعمك هنا 🍽️', barbers:'+ سجل كحلاق هنا 💈', bakeries:'+ سجل مخبزك هنا 🍞', clothes:'+ سجل محل لبس هنا 👕', vets:'+ سجل كدكتور بيطري هنا 🐾', nurseries:'+ سجل حضانة هنا 🍼', cafes:'+ سجل كافيه هنا ☕', carwash:'+ سجل مغسلة هنا 🚗', studios:'+ سجل ستوديو هنا 📸', attar:'+ سجل عطارة هنا 🌿', gold:'+ سجل محل دهب هنا 💍', libraries:'+ سجل مكتبة هنا 📖', mechanics:'+ سجل كميكانيكي هنا 🛠️', shoes:'+ سجل محل أحذية هنا 👟', gaming:'+ سجل بلايستيشن هنا 🎮'};
  let arr = DATA[k]||[];
  let seen = new Set();
  arr = arr.filter(x=>{
    let key = ((x.phone||'') + '|' + (x.title||x.name||'')).trim();
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  document.getElementById('homeView').style.display='none';
  document.getElementById('catView').style.display='block';
  document.getElementById('catTitle').innerText = titles[k]||k;
  document.getElementById('addInCatBtn').innerText = addLabels[k] || '+ سجل هنا ✅';
  document.getElementById('catList').innerHTML = arr.map(x=>'<div class=item><b>'+(x.title||x.name)+'</b><span>'+(x.phone||'')+'</span><p>'+(x.text||x.desc||'')+'</p><a href="tel:'+(x.phone||'')+'">اتصل 📞</a> <a href="https://wa.me/2'+(x.phone||'').replace(/^0/,'')+'" target="_blank">واتساب 💬</a></div>').join('') || '<div class=item>لسه مفيش حد هنا، سجل انت اول واحد!</div>';
  window.scrollTo(0,0);
}
function goAdd(){
  backHome();
  setTimeout(()=>{
    let sel = document.getElementById('cat');
    if(sel) sel.value = currentCat;
    document.getElementById('add').scrollIntoView({behavior:'smooth'});
  }, 100);
}
function backHome(){ document.getElementById('catView').style.display='none'; document.getElementById('homeView').style.display='block'; window.scrollTo(0,0); }
async function addData(){
  if(isAdding) return;
  let body={cat:document.getElementById('cat').value, name:document.getElementById('name').value.trim(), phone:document.getElementById('phone').value.trim(), text:document.getElementById('text').value};
  if(!body.name){alert('اكتب الاسم الاول');return;}
  if(!body.phone){alert('اكتب رقم الموبايل');return;}
  let exists = (DATA[body.cat]||[]).some(x => (x.phone||'').trim() == body.phone);
  if(exists){ alert('انت متسجل قبل كده في القسم ده يا بطل 😅'); return; }
  isAdding = true;
  let btn = document.getElementById('addBtn');
  if(btn){ btn.innerText = 'جارى التسجيل... ⏳'; btn.disabled = true; }
  try{
    await fetch('/api/add',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    alert('تم التسجيل بنجاح ✅'); location.reload();
  }catch(e){ isAdding = false; if(btn){ btn.innerText = 'سجل دلوقتي ✅'; btn.disabled = false; } alert('حصل مشكلة، جرب تاني'); }
}
</script>
</body></html>
`);
});

module.exports = app;
