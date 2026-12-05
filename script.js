(()=>{
const CFG={phone:"0560983384",intl:"966560983384",phone2:"0597391722",intl2:"966597391722",fb:"https://www.facebook.com/share/17UzqgSwiu/"};
const seq=(n,p,s)=>Array.from({length:n},(_,i)=>p+(i+1)+s);
const IMGS=[
'images/photo_5810128352856183577_y.jpg',
'images/photo_5810128352856183578_x.jpg',
'images/photo_5810128352856183579_x.jpg',
'images/photo_5810128352856183580_y.jpg',
'images/photo_5810128352856183581_y.jpg',
'images/photo_5810128352856183582_y.jpg',
'images/photo_5810128352856183583_y.jpg'
];
const ALT=['كوشة زفاف في الدمام','تأجير كوشات الدمام','طولات عشاء وبوفيه','تجهيز حفلات ومناسبات الدمام','كنب ومجالس للمناسبات','ديكور وإضاءة حفلات','مدخل حفل مزين','كوشة خطوبة وتخرج'];
const SHOW=12,STEP=12;
const TH=[
{n:'وردي ملكي',c:['#fff0f5','#f4a6c4','#d6427f'],d:'ثيم ناعم ومشرق يجمع الوردي الهادئ مع لمسات أنيقة، مناسب لحفلات الزفاف والخطوبة والمواليد.'},
{n:'ذهبي فاخر',c:['#fff7e6','#e8cf9f','#b8892f'],d:'ثيم فخم بلمعة ذهبية دافئة يمنح الكوشة حضورًا ملكيًا، مناسب للأفراح الكبيرة والمناسبات الراقية.'},
{n:'أبيض وكريمي',c:['#ffffff','#efe6d6','#c9a060'],d:'ثيم هادئ وكلاسيكي بالأبيض والكريمي مع تفاصيل ذهبية، يناسب الخطوبة وعقد القران والمناسبات الأنيقة.'},
{n:'بنفسجي ملكي',c:['#efe1f7','#9b5bc0','#4b1d63'],d:'ثيم جريء وأنيق بدرجات البنفسجي، يمنح الكوشة شخصية مميزة ويناسب حفلات الزفاف والتخرج.'},
{n:'أزرق ملكي',c:['#e4eefc','#6b93d6','#1f3c88'],d:'ثيم رزين ومنعش بدرجات الأزرق، مناسب لحفلات التخرج والمواليد والمناسبات العائلية.'},
{n:'أخضر زمردي',c:['#e3f6ee','#4fb58a','#0d6b4a'],d:'ثيم طبيعي وفخم بالأخضر الزمردي مع زهور وتفاصيل راقية، يناسب الأفراح والاستراحات.'},
{n:'أحمر ورد',c:['#ffe6e3','#e0645a','#a31621'],d:'ثيم رومانسي دافئ بالأحمر والورد، مناسب لحفلات الزفاف والخطوبة ومناسبات المحبة.'},
{n:'رمادي أنيق',c:['#f1f2f5','#a5adba','#4a5262'],d:'ثيم عصري هادئ بدرجات الرمادي، يناسب المناسبات الحديثة وحفلات التخرج والفعاليات.'}
];
const $=(s,e=document)=>e.querySelector(s);
const $$=(s,e=document)=>[...e.querySelectorAll(s)];
const P={
arch:'<path d="M5 21V11a7 7 0 0114 0v10"/><path d="M3 21h18M12 4v3"/>',
heart:'<path d="M20.8 5.6a5 5 0 00-7.1 0L12 7.3l-1.7-1.7a5 5 0 00-7.1 7.1l8.8 8.8 8.8-8.8a5 5 0 000-7.1z"/>',
party:'<path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14"/><path d="M12 7c-2-3-5-3-5 0s5 0 5 0 5 3 5 0-3-3-5 0"/>',
table:'<path d="M3 9h18M5 9v11M19 9v11M8 5h8"/>',
dine:'<path d="M6 3v8M4 3v5a2 2 0 004 0V3M6 11v10"/><path d="M17 3c-2 2-3 5-3 8h3v10"/>',
sofa:'<path d="M4 11V8a3 3 0 013-3h10a3 3 0 013 3v3"/><path d="M2 15a2 2 0 014 0v1h12v-1a2 2 0 014 0v4H2z"/>',
net:'<path d="M4 4h16v16H4zM4 9h16M4 14h16M9 4v16M14 4v16"/>',
camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
gift:'<path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14"/><path d="M12 7c-2-3-5-3-5 0s5 0 5 0 5 3 5 0-3-3-5 0"/>',
box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>',
door:'<path d="M6 21V10a6 6 0 0112 0v11M3 21h18M12 10v11"/>',
sparkle:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 2 3 3 6 3s6-1 6-3v-5"/>',
cake:'<path d="M4 21h16M5 21v-7h14v7"/><path d="M5 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2M12 12V8M12 8c-1-1-1-2 0-3 1 1 1 2 0 3z"/>',
moon:'<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
users:'<path d="M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1a3.5 3.5 0 00-2.5-3.3"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
chat:'<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-5.4A8 8 0 1121 12z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>'
};
const ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(P[n]||'')+'</svg>';
const tel='tel:+'+CFG.intl;
const tel2='tel:+'+CFG.intl2;
const wa='https://wa.me/'+CFG.intl;
const items=[['home','الرئيسية'],['services','خدماتنا'],['works','أعمالنا'],['about','من نحن'],['areas','مناطقنا'],['reviews','آراء العملاء'],['faq','أسئلة شائعة'],['contact','تواصل معنا']];
const svc=['تأجير كوشات','كوشات الزفاف والأعراس','كوشات المناسبات','تأجير طولات','طولات العشاء والبوفيه','تأجير كنب ومجالس','شبكات وفواصل ديكور','خلفيات وركن تصوير','تجهيز حفلات كاملة','تأجير لوازم الحفلات','إضاءة وزينة وديكور','مداخل الحفلات'];
const kw=['تأجير كوشات الدمام','كوشات زفاف','كوشات خطوبة','كوشات تخرج','طولات عشاء','تأجير كنب','شبكات وفواصل ديكور','ركن تصوير','مداخل حفلات','إضاءة وزينة','لوازم حفلات','تجهيز حفلات كامل'];

const cur0=document.createElement('div');
cur0.className='curtain';
cur0.innerHTML='<i></i><i></i>';
document.body.appendChild(cur0);
setTimeout(()=>cur0.remove(),2500);

const sprite=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="p1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a2275"/><stop offset="1" stop-color="#14081d"/></linearGradient><linearGradient id="p2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0709f"/><stop offset="1" stop-color="#d6427f"/></linearGradient></defs>
<symbol id="lg" viewBox="0 0 48 48"><rect width="48" height="48" rx="14" fill="url(#p1)"/><path d="M11 40V23a13 13 0 0126 0v17" fill="none" stroke="#e8cf9f" stroke-width="2.6" stroke-linecap="round"/><path d="M24 14l2 5 5 .4-3.8 3.2 1.2 5L24 25l-4.4 2.6 1.2-5L17 19.4l5-.4z" fill="url(#p2)"/><path d="M8 40h32" stroke="#e8cf9f" stroke-width="2.6" stroke-linecap="round"/></symbol>
<symbol id="ph" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></symbol>
<symbol id="wa" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></symbol></svg>`;
const header=`<header id="hd"><div class="hd-in">
<a class="brand" href="#home" aria-label="كوشات الدمام"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>كوشات الدمام</b><small>تجهيز حفلات ومناسبات • الشرقية</small></span></a>
<nav class="nav" id="nav" aria-label="القائمة الرئيسية">${items.map((i,k)=>`<a href="#${i[0]}"${k===0?' class="on"':''}>${i[1]}</a>`).join('')}</nav>
<a class="callbtn" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg><span>${CFG.phone}</span></a>
<button class="burger" id="bg" aria-label="القائمة" aria-expanded="false"><span></span><span></span><span></span></button>
</div></header><div class="ov" id="ov"></div>`;
const footer=`<footer><div class="wrap">
<div class="ft-grid">
<div><div class="brand"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>كوشات الدمام</b><small>تجهيز حفلات ومناسبات • الشرقية</small></span></div><p class="fd">نقدم في الدمام والمنطقة الشرقية تأجير الكوشات والطولات والكنب والشبكات وفواصل الديكور وأركان التصوير ولوازم الحفلات، وتجهيز الحفلات والمناسبات بإتقان وتنسيق راقٍ والتزام بالمواعيد.</p></div>
<div><h4>روابط سريعة</h4><ul>${items.map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join('')}</ul></div>
<div><h4>خدماتنا</h4><ul>${svc.map(s=>`<li><a href="#services">${s}</a></li>`).join('')}</ul></div>
<div><h4>بيانات التواصل</h4><ul><li><a class="ltr" href="${tel}">${CFG.phone}</a></li><li><a class="ltr" href="${tel2}">${CFG.phone2}</a></li><li><a href="${wa}" target="_blank" rel="noopener">واتساب</a></li><li>الدمام والمنطقة الشرقية – السعودية</li></ul></div>
</div>
<p class="seo">كوشات الدمام • تأجير كوشات الدمام • كوشات زواج • كوشات خطوبة وملكة • كوشات تخرج • تأجير طولات • طولات عشاء • تأجير كنب • تأجير شبكات ديكور • ركن تصوير حفلات • تجهيز حفلات الدمام • تجهيز مناسبات المنطقة الشرقية • تأجير لوازم حفلات • كوشات الخبر والظهران والقطيف والجبيل والأحساء</p>
<div class="cp"><p>جميع الحقوق محفوظة © 2026 كوشات الدمام</p><p>تصميم وبرمجة <a href="${CFG.fb}" target="_blank" rel="noopener">GMTWeb</a></p></div>
</div></footer>
<div class="fl2"><a class="fb wa" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب"><svg viewBox="0 0 24 24"><use href="#wa"/></svg></a><a class="fb cl" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg></a></div>`;
document.body.insertAdjacentHTML('afterbegin',sprite+header);
document.body.insertAdjacentHTML('beforeend',footer);

$('#trk').innerHTML=[...kw,...kw].map(k=>`<span>${k}</span>`).join('');

const L=$('#lights');
if(L){
const cols=['#e8cf9f','#f0709f','#ffffff'];
let h='<svg viewBox="0 0 300 60" preserveAspectRatio="none"><path d="M0 2Q50 54 100 2Q150 54 200 2Q250 54 300 2" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>';
for(let s=0;s<3;s++){
for(let j=1;j<=6;j++){
const t=j/7;
const y=2*(1-t)*(1-t)+108*t*(1-t)+2*t*t;
const x=((s+t)/3)*100;
const c=cols[(s*6+j)%3];
h+=`<i class="bulb" style="left:${x}%;top:${y}px;background:${c};box-shadow:0 0 12px 4px ${c}aa;animation-delay:${(Math.random()*2).toFixed(2)}s"></i>`;
}
}
L.innerHTML=h;
}

$$('.spk').forEach(b=>{
for(let i=0;i<16;i++){
const e=document.createElement('i');
const z=8+Math.random()*14;
e.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${2.5+Math.random()*3}s;animation-delay:${-Math.random()*4}s`;
b.appendChild(e);
}
});

const pv=$('#pv'),sws=$('#sws');
if(pv&&sws){
const nm=$('#thn'),ds=$('#thd'),lk=$('#thw');
const pick=i=>{
const t=TH[i];
pv.style.setProperty('--c1',t.c[0]);
pv.style.setProperty('--c2',t.c[1]);
pv.style.setProperty('--c3',t.c[2]);
nm.textContent=t.n;
ds.textContent=t.d;
lk.href=wa+'?text='+encodeURIComponent('السلام عليكم، أريد كوشة بثيم '+t.n);
lk.target='_blank';
lk.rel='noopener';
$$('.sw',sws).forEach((b,k)=>b.classList.toggle('on',k===i));
};
sws.innerHTML=TH.map((t,i)=>`<button class="sw" type="button" aria-label="${t.n}" style="background:linear-gradient(135deg,${t.c[1]},${t.c[2]})"></button>`).join('');
$$('.sw',sws).forEach((b,i)=>b.addEventListener('click',()=>pick(i)));
pick(0);
}

const mg=$('#mg');
if(mg){
mg.innerHTML=IMGS.map((src,i)=>{
const vis=i<SHOW;
return `<button class="mi gi${vis?' rev':' hid'}"${vis?` data-a="zoom" data-d="${i%3}"`:''} aria-label="عرض الصورة"><img src="${encodeURI(src)}" alt="${ALT[i%ALT.length]} – كوشات الدمام" loading="lazy"></button>`;
}).join('');
const more=$('#mgm');
const left=()=>$$('.mi.hid',mg);
const sync=()=>{if(!left().length)more.parentElement.style.display='none'};
more.addEventListener('click',()=>{
left().slice(0,STEP).forEach((el,k)=>{
el.classList.remove('hid');
el.classList.add('pop');
el.style.animationDelay=(k*0.05)+'s';
});
sync();
});
sync();
}

$$('.req').forEach(a=>{
a.href=wa+'?text='+encodeURIComponent('السلام عليكم، أريد الاستفسار عن خدمة '+a.dataset.s);
a.target='_blank';
a.rel='noopener';
});

$$('[data-ic]').forEach(e=>{e.innerHTML=ic(e.dataset.ic)});

const hd=$('#hd'),nav=$('#nav'),bg=$('#bg'),ov=$('#ov'),pg=$('#pg');
const links=$$('#nav a');
links.forEach((a,i)=>a.style.setProperty('--i',i));
const setMenu=o=>{
nav.classList.toggle('open',o);
ov.classList.toggle('show',o);
bg.classList.toggle('x',o);
bg.setAttribute('aria-expanded',String(o));
document.body.classList.toggle('lock',o);
};
bg.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
ov.addEventListener('click',()=>setMenu(false));
links.forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>1180)setMenu(false)});
const onScroll=()=>{
hd.classList.toggle('sc',scrollY>20);
const m=document.documentElement.scrollHeight-innerHeight;
pg.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')';
};
onScroll();
addEventListener('scroll',onScroll,{passive:true});

const spy=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const key=en.target.dataset.nav||en.target.id;
links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+key));
}
});
},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>spy.observe(s));

const rv=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const t=en.target;
t.classList.add('in');
rv.unobserve(t);
setTimeout(()=>t.classList.remove('rev','in'),1900);
}
});
},{threshold:.1});
$$('.rev').forEach(el=>rv.observe(el));

$$('.fq-i button').forEach(b=>{
b.addEventListener('click',()=>{
const it=b.parentElement,p=b.nextElementSibling,open=it.classList.contains('open');
$$('.fq-i.open').forEach(o=>{
o.classList.remove('open');
o.lastElementChild.style.maxHeight=null;
o.firstElementChild.setAttribute('aria-expanded','false');
});
if(!open){
it.classList.add('open');
p.style.maxHeight=p.scrollHeight+'px';
b.setAttribute('aria-expanded','true');
}
});
});

const gi=$$('.gi');
if(gi.length){
const lb=document.createElement('div');
lb.className='lb';
lb.innerHTML='<button class="lc" aria-label="إغلاق">×</button><button class="ln" aria-label="التالي">‹</button><button class="lp" aria-label="السابق">›</button><img alt="">';
document.body.appendChild(lb);
let cur=0;
const show=i=>{
cur=(i+gi.length)%gi.length;
$('img',lb).src=gi[cur].querySelector('img').src;
lb.classList.add('show');
document.body.classList.add('lock');
};
const hide=()=>{
lb.classList.remove('show');
document.body.classList.remove('lock');
};
gi.forEach((g,i)=>g.addEventListener('click',()=>show(i)));
$('.lc',lb).addEventListener('click',hide);
$('.ln',lb).addEventListener('click',()=>show(cur+1));
$('.lp',lb).addEventListener('click',()=>show(cur-1));
lb.addEventListener('click',e=>{if(e.target===lb)hide()});
addEventListener('keydown',e=>{
if(!lb.classList.contains('show'))return;
if(e.key==='Escape')hide();
if(e.key==='ArrowLeft')show(cur+1);
if(e.key==='ArrowRight')show(cur-1);
});
}
})();