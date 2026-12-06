const PAGES=[["index.html","الرئيسية"],["quran.html","القرآن الكريم"],["hisn.html","حصن المسلم"],["prayer.html","مواقيت الصلاة"],["qibla.html","اتجاه القبلة"]];
function shell(title){
  const cur=location.pathname.split("/").pop()||"index.html";
  document.body.insertAdjacentHTML("afterbegin",
   `<header><h1>${title}</h1></header><nav>${PAGES.map(p=>`<a href="${p[0]}" class="${p[0]==cur?"on":""}">${p[1]}</a>`).join("")}</nav>`);
  document.head.insertAdjacentHTML("beforeend","<style>footer{background:var(--g2);color:#d9e8e2;margin-top:24px;padding:22px 16px;font-size:.85rem}footer a{color:#fff}footer .src{opacity:.8;margin-bottom:14px}footer .credit{border-top:1px solid #ffffff33;padding-top:14px}footer .credit p{margin:2px 0}footer .contact{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:10px}footer a.fb{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#1877f2;box-shadow:0 2px 6px #0004}</style>");
  document.body.insertAdjacentHTML("beforeend",`<footer><div class="src">القرآن: alquran.cloud · الأذكار: rn0x/hisn_almuslim_json · المواقيت: AlAdhan</div><div class="credit"><p>لا تنسونا من صالح دعائكم</p><p>جميع الحقوق محفوظة للمطور Gaser Madi</p><div class="contact"><span>للتواصل</span><a class="fb" href="https://www.facebook.com/jasser.mady" target="_blank" rel="noopener" aria-label="فيسبوك"><svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a></div></div></footer>`);
}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
async function getJSON(u){const r=await fetch(u);if(!r.ok)throw new Error(r.status);return r.json();}
function getPlace(){
  return new Promise((res,rej)=>{
    if(!navigator.geolocation)return rej(new Error("no geolocation"));
    navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lon:p.coords.longitude}),rej,{timeout:15000,maximumAge:600000});
  });
}
