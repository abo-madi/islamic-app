const PAGES=[["index.html","الرئيسية"],["quran.html","القرآن الكريم"],["hisn.html","حصن المسلم"],["prayer.html","مواقيت الصلاة"],["qibla.html","اتجاه القبلة"]];
function shell(title){
  const cur=location.pathname.split("/").pop()||"index.html";
  document.body.insertAdjacentHTML("afterbegin",
   `<header><h1>${title}</h1></header><nav>${PAGES.map(p=>`<a href="${p[0]}" class="${p[0]==cur?"on":""}">${p[1]}</a>`).join("")}</nav>`);
  document.body.insertAdjacentHTML("beforeend",`<footer>القرآن: alquran.cloud · الأذكار: rn0x/hisn_almuslim_json · المواقيت: AlAdhan<div class="credit"><p>لا تنسونا من صالح دعائكم</p><p>جميع الحقوق محفوظة للمطور Gaser Madi</p><p>للتواصل: <a href="https://www.facebook.com/jasser.mady" target="_blank" rel="noopener">فيسبوك</a></p></div></footer>`);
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
